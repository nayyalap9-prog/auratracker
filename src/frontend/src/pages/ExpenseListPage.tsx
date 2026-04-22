import { EmptyState } from "@/components/EmptyState";
import { DEFAULT_FILTERS, ExpenseFilters } from "@/components/ExpenseFilters";
import type { FilterState } from "@/components/ExpenseFilters";
import { ExpenseForm } from "@/components/ExpenseForm";
import { ExpenseTable } from "@/components/ExpenseTable";
import type { SortDir, SortField } from "@/components/ExpenseTable";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  useAllExpenses,
  useDeleteExpense,
  useDeleteExpenses,
} from "@/hooks/useBackend";
import { formatCurrency, timestampToDate } from "@/lib/utils";
import type { Expense } from "@/types/index";
import { Plus, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";

// ─── Helpers ─────────────────────────────────────────────────────────────────

function filterExpenses(expenses: Expense[], f: FilterState): Expense[] {
  return expenses.filter((e) => {
    if (f.search) {
      const q = f.search.toLowerCase();
      const matches =
        (e.description ?? "").toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q);
      if (!matches) return false;
    }
    if (f.categories.length > 0 && !f.categories.includes(e.category))
      return false;
    if (f.fromDate) {
      const from = new Date(f.fromDate);
      if (timestampToDate(e.date) < from) return false;
    }
    if (f.toDate) {
      const to = new Date(f.toDate);
      to.setHours(23, 59, 59);
      if (timestampToDate(e.date) > to) return false;
    }
    if (f.minAmount) {
      const min = Number(f.minAmount) * 100;
      if (Number(e.amount) < min) return false;
    }
    if (f.maxAmount) {
      const max = Number(f.maxAmount) * 100;
      if (Number(e.amount) > max) return false;
    }
    return true;
  });
}

function sortExpenses(
  expenses: Expense[],
  field: SortField,
  dir: SortDir,
): Expense[] {
  return [...expenses].sort((a, b) => {
    let cmp = 0;
    if (field === "date") {
      cmp = Number(a.date - b.date);
    } else if (field === "amount") {
      cmp = Number(a.amount - b.amount);
    } else if (field === "category") {
      cmp = a.category.localeCompare(b.category);
    }
    return dir === "asc" ? cmp : -cmp;
  });
}

// ─── Page ─────────────────────────────────────────────────────────────────────

const PAGE_SIZE = 50;

export default function ExpenseListPage() {
  const { data: allExpenses = [], isLoading } = useAllExpenses();
  const deleteExpense = useDeleteExpense();
  const deleteExpenses = useDeleteExpenses();

  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [sortField, setSortField] = useState<SortField>("date");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [page, setPage] = useState(0);

  // Modals
  const [showAddModal, setShowAddModal] = useState(false);
  const [editExpense, setEditExpense] = useState<Expense | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Expense | null>(null);
  const [showBulkDeleteDialog, setShowBulkDeleteDialog] = useState(false);

  // ─── Derived data ────────────────────────────────────────────────────────

  const filtered = useMemo(
    () => filterExpenses(allExpenses, filters),
    [allExpenses, filters],
  );
  const sorted = useMemo(
    () => sortExpenses(filtered, sortField, sortDir),
    [filtered, sortField, sortDir],
  );
  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const paginated = sorted.slice(
    page * PAGE_SIZE,
    page * PAGE_SIZE + PAGE_SIZE,
  );

  const totalSelected = selectedIds.size;
  const totalAmount = filtered.reduce((sum, e) => sum + Number(e.amount), 0);

  // ─── Handlers ────────────────────────────────────────────────────────────

  function handleSort(field: SortField) {
    if (sortField === field) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDir("desc");
    }
    setPage(0);
  }

  function handleSelectId(id: string, checked: boolean) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  }

  function handleSelectAll(checked: boolean) {
    if (checked) {
      setSelectedIds(new Set(paginated.map((e) => e.id.toString())));
    } else {
      setSelectedIds(new Set());
    }
  }

  function handleClearFilters() {
    setFilters(DEFAULT_FILTERS);
    setPage(0);
  }

  async function handleDeleteSingle() {
    if (!deleteTarget) return;
    await deleteExpense.mutateAsync(deleteTarget.id);
    setDeleteTarget(null);
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.delete(deleteTarget.id.toString());
      return next;
    });
  }

  async function handleBulkDelete() {
    const ids = Array.from(selectedIds).map((s) => BigInt(s));
    await deleteExpenses.mutateAsync(ids);
    setSelectedIds(new Set());
    setShowBulkDeleteDialog(false);
  }

  // ─── Render ──────────────────────────────────────────────────────────────

  return (
    <div data-ocid="expenses.page" className="flex flex-col gap-0 h-full">
      {/* Page header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-card border-b border-border px-6 py-5"
      >
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-display font-semibold text-foreground">
              Expenses
            </h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              {isLoading
                ? "Loading…"
                : `${filtered.length} expenses · ${formatCurrency(totalAmount)}`}
            </p>
          </div>
          <Button
            onClick={() => setShowAddModal(true)}
            className="gap-2 shadow-subtle"
            data-ocid="expenses.add_button"
          >
            <Plus className="h-4 w-4" />
            Add expense
          </Button>
        </div>
      </motion.div>

      {/* Filters */}
      <div className="bg-card/60 border-b border-border px-6 py-4">
        <ExpenseFilters
          filters={filters}
          onChange={(f) => {
            setFilters(f);
            setPage(0);
          }}
          onClear={handleClearFilters}
          resultCount={filtered.length}
        />
      </div>

      {/* Bulk action bar */}
      {totalSelected > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-primary/10 border-b border-primary/20 px-6 py-2.5 flex items-center gap-3"
        >
          <span className="text-sm text-primary font-medium">
            {totalSelected} selected
          </span>
          <Button
            size="sm"
            variant="destructive"
            className="gap-1.5 h-8"
            onClick={() => setShowBulkDeleteDialog(true)}
            data-ocid="expenses.bulk_delete_button"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Delete selected
          </Button>
          <Button
            size="sm"
            variant="ghost"
            className="h-8 text-muted-foreground"
            onClick={() => setSelectedIds(new Set())}
            data-ocid="expenses.deselect_button"
          >
            Deselect all
          </Button>
        </motion.div>
      )}

      {/* Table area */}
      <div className="flex-1 bg-background overflow-auto">
        {!isLoading && sorted.length === 0 ? (
          <div data-ocid="expenses.empty_state">
            <EmptyState
              icon="💸"
              heading="No expenses found"
              subtext={
                filtered.length === 0 && allExpenses.length > 0
                  ? "Try adjusting your filters or clearing the search."
                  : "Start tracking your spending by adding your first expense."
              }
              ctaLabel="Add first expense"
              onCta={() => setShowAddModal(true)}
            />
          </div>
        ) : (
          <ExpenseTable
            expenses={paginated}
            isLoading={isLoading}
            selectedIds={selectedIds}
            onSelectId={handleSelectId}
            onSelectAll={handleSelectAll}
            onEdit={(e) => setEditExpense(e)}
            onDelete={(e) => setDeleteTarget(e)}
            sortField={sortField}
            sortDir={sortDir}
            onSort={handleSort}
            newlyAddedId={undefined}
          />
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="bg-card/60 border-t border-border px-6 py-3 flex items-center justify-between gap-4">
          <span className="text-xs text-muted-foreground">
            Page {page + 1} of {totalPages}
          </span>
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="outline"
              disabled={page === 0}
              onClick={() => setPage((p) => p - 1)}
              data-ocid="expenses.pagination_prev"
              className="h-8"
            >
              Previous
            </Button>
            <Button
              size="sm"
              variant="outline"
              disabled={page >= totalPages - 1}
              onClick={() => setPage((p) => p + 1)}
              data-ocid="expenses.pagination_next"
              className="h-8"
            >
              Next
            </Button>
          </div>
        </div>
      )}

      {/* FAB */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => setShowAddModal(true)}
        data-ocid="expenses.fab_button"
        aria-label="Add expense"
        className="fixed bottom-6 right-6 z-40 h-14 w-14 rounded-full bg-primary text-primary-foreground shadow-elevated flex items-center justify-center transition-smooth md:hidden"
      >
        <Plus className="h-6 w-6" />
      </motion.button>

      {/* Add modal */}
      <Dialog open={showAddModal} onOpenChange={setShowAddModal}>
        <DialogContent
          className="bg-card border-border max-w-md"
          data-ocid="expenses.add_dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display text-foreground">
              Add Expense
            </DialogTitle>
          </DialogHeader>
          <ExpenseForm
            onSuccess={() => setShowAddModal(false)}
            onCancel={() => setShowAddModal(false)}
          />
        </DialogContent>
      </Dialog>

      {/* Edit modal */}
      <Dialog
        open={!!editExpense}
        onOpenChange={(v) => !v && setEditExpense(null)}
      >
        <DialogContent
          className="bg-card border-border max-w-md"
          data-ocid="expenses.edit_dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display text-foreground">
              Edit Expense
            </DialogTitle>
          </DialogHeader>
          {editExpense && (
            <ExpenseForm
              expense={editExpense}
              onSuccess={() => setEditExpense(null)}
              onCancel={() => setEditExpense(null)}
            />
          )}
        </DialogContent>
      </Dialog>

      {/* Single delete confirm */}
      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(v) => !v && setDeleteTarget(null)}
      >
        <AlertDialogContent
          className="bg-card border-border"
          data-ocid="expenses.delete_dialog"
        >
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display text-foreground">
              Delete expense?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-muted-foreground">
              This will permanently remove{" "}
              <strong>{deleteTarget?.category}</strong> expense of{" "}
              <strong>
                {deleteTarget ? formatCurrency(deleteTarget.amount) : ""}
              </strong>
              . This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              data-ocid="expenses.delete_cancel_button"
              className="bg-muted/40"
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteSingle}
              data-ocid="expenses.delete_confirm_button"
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Bulk delete confirm */}
      <AlertDialog
        open={showBulkDeleteDialog}
        onOpenChange={setShowBulkDeleteDialog}
      >
        <AlertDialogContent
          className="bg-card border-border"
          data-ocid="expenses.bulk_delete_dialog"
        >
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display text-foreground">
              Delete {totalSelected} expenses?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-muted-foreground">
              This will permanently remove all {totalSelected} selected
              expenses. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              data-ocid="expenses.bulk_delete_cancel_button"
              className="bg-muted/40"
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleBulkDelete}
              data-ocid="expenses.bulk_delete_confirm_button"
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete {totalSelected}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
