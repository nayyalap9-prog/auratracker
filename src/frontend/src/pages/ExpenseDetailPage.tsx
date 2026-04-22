import { ExpenseForm } from "@/components/ExpenseForm";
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
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { useAllExpenses, useDeleteExpense } from "@/hooks/useBackend";
import { CATEGORY_COLORS, CATEGORY_ICONS } from "@/lib/constants";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Expense } from "@/types/index";
import { useNavigate, useParams } from "@tanstack/react-router";
import { ArrowLeft, Calendar, Edit2, Tag, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

function DetailField({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3 p-4 rounded-xl bg-muted/30 border border-border/60">
      <div className="mt-0.5 p-2 rounded-lg bg-primary/10">
        <Icon className="h-4 w-4 text-primary" />
      </div>
      <div className="min-w-0">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-0.5">
          {label}
        </p>
        <div className="text-sm text-foreground font-medium">{value}</div>
      </div>
    </div>
  );
}

export default function ExpenseDetailPage() {
  const params = useParams({ strict: false });
  const navigate = useNavigate();
  const id = params.id ? BigInt(params.id) : null;

  const { data: allExpenses = [], isLoading } = useAllExpenses();
  const deleteExpense = useDeleteExpense();

  const [showEdit, setShowEdit] = useState(false);
  const [showDelete, setShowDelete] = useState(false);

  const expense: Expense | undefined = id
    ? allExpenses.find((e) => e.id === id)
    : undefined;

  async function handleDelete() {
    if (!expense) return;
    await deleteExpense.mutateAsync(expense.id);
    navigate({ to: "/expenses" });
  }

  if (isLoading) {
    return (
      <div
        data-ocid="expense_detail.loading_state"
        className="max-w-xl mx-auto px-6 py-10 space-y-4"
      >
        <Skeleton className="h-8 w-48 bg-muted/50" />
        <Skeleton className="h-32 w-full bg-muted/50 rounded-xl" />
        <Skeleton className="h-16 w-full bg-muted/50 rounded-xl" />
        <Skeleton className="h-16 w-full bg-muted/50 rounded-xl" />
      </div>
    );
  }

  if (!expense) {
    return (
      <div
        data-ocid="expense_detail.error_state"
        className="flex flex-col items-center justify-center min-h-[50vh] gap-4"
      >
        <p className="text-2xl">🔍</p>
        <h2 className="text-lg font-display font-semibold text-foreground">
          Expense not found
        </h2>
        <p className="text-sm text-muted-foreground">
          This expense may have been deleted.
        </p>
        <Button
          variant="outline"
          onClick={() => navigate({ to: "/expenses" })}
          data-ocid="expense_detail.back_button"
          className="gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Expenses
        </Button>
      </div>
    );
  }

  const color = CATEGORY_COLORS[expense.category] ?? "oklch(0.6 0.1 220)";
  const icon = CATEGORY_ICONS[expense.category] ?? "📦";

  return (
    <div
      data-ocid="expense_detail.page"
      className="max-w-xl mx-auto px-4 sm:px-6 py-8"
    >
      {/* Back link */}
      <motion.div
        initial={{ opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.25 }}
      >
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate({ to: "/expenses" })}
          data-ocid="expense_detail.back_link"
          className="gap-1.5 text-muted-foreground hover:text-foreground mb-6 -ml-2"
        >
          <ArrowLeft className="h-4 w-4" />
          All Expenses
        </Button>
      </motion.div>

      {/* Hero card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.05 }}
        className="bg-card border border-border rounded-2xl p-6 mb-6 shadow-subtle"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-subtle"
              style={{ backgroundColor: `${color}22` }}
            >
              {icon}
            </div>
            <div>
              <Badge
                variant="outline"
                className="mb-1.5 text-xs border-0 px-2 py-0.5"
                style={{
                  backgroundColor: `${color}22`,
                  color,
                }}
              >
                {expense.category}
              </Badge>
              <p className="text-3xl font-display font-bold text-foreground">
                {formatCurrency(expense.amount)}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Button
              size="icon"
              variant="outline"
              className="h-9 w-9 border-border hover:border-primary/60 hover:text-primary transition-smooth"
              onClick={() => setShowEdit(true)}
              data-ocid="expense_detail.edit_button"
              aria-label="Edit expense"
            >
              <Edit2 className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="outline"
              className="h-9 w-9 border-border hover:border-destructive/60 hover:text-destructive transition-smooth"
              onClick={() => setShowDelete(true)}
              data-ocid="expense_detail.delete_button"
              aria-label="Delete expense"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Details */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.12 }}
        className="space-y-3"
      >
        <DetailField
          icon={Calendar}
          label="Date"
          value={formatDate(expense.date)}
        />
        <DetailField
          icon={Tag}
          label="Category"
          value={
            <span className="flex items-center gap-1.5">
              <span>{icon}</span>
              {expense.category}
            </span>
          }
        />
        {expense.description && (
          <div className="flex items-start gap-3 p-4 rounded-xl bg-muted/30 border border-border/60">
            <div className="mt-0.5 p-2 rounded-lg bg-primary/10">
              <span className="text-base">📝</span>
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-0.5">
                Description
              </p>
              <p className="text-sm text-foreground leading-relaxed break-words">
                {expense.description}
              </p>
            </div>
          </div>
        )}

        {/* ID reference */}
        <div className="flex items-center justify-between px-4 py-3 rounded-xl border border-border/40 bg-muted/10">
          <span className="text-xs text-muted-foreground">Expense ID</span>
          <span className="text-xs font-mono text-muted-foreground">
            #{expense.id.toString()}
          </span>
        </div>
      </motion.div>

      {/* Edit Dialog */}
      <Dialog open={showEdit} onOpenChange={setShowEdit}>
        <DialogContent
          className="bg-card border-border max-w-md"
          data-ocid="expense_detail.edit_dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display text-foreground">
              Edit Expense
            </DialogTitle>
          </DialogHeader>
          <ExpenseForm
            expense={expense}
            onSuccess={() => setShowEdit(false)}
            onCancel={() => setShowEdit(false)}
          />
        </DialogContent>
      </Dialog>

      {/* Delete Dialog */}
      <AlertDialog open={showDelete} onOpenChange={setShowDelete}>
        <AlertDialogContent
          className="bg-card border-border"
          data-ocid="expense_detail.delete_dialog"
        >
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display text-foreground">
              Delete this expense?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-muted-foreground">
              This will permanently remove the{" "}
              <strong>{expense.category}</strong> expense of{" "}
              <strong>{formatCurrency(expense.amount)}</strong>. This action
              cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              data-ocid="expense_detail.delete_cancel_button"
              className="bg-muted/40"
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              data-ocid="expense_detail.delete_confirm_button"
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete expense
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
