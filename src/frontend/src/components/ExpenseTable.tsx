import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CATEGORY_COLORS, CATEGORY_ICONS } from "@/lib/constants";
import { cn, formatCurrency, formatDate } from "@/lib/utils";
import type { Expense } from "@/types/index";
import {
  ArrowUpDown,
  ChevronDown,
  ChevronUp,
  Edit2,
  Trash2,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

export type SortField = "date" | "amount" | "category";
export type SortDir = "asc" | "desc";

interface ExpenseTableProps {
  expenses: Expense[];
  isLoading: boolean;
  selectedIds: Set<string>;
  onSelectId: (id: string, checked: boolean) => void;
  onSelectAll: (checked: boolean) => void;
  onEdit: (expense: Expense) => void;
  onDelete: (expense: Expense) => void;
  sortField: SortField;
  sortDir: SortDir;
  onSort: (field: SortField) => void;
  newlyAddedId?: string;
}

function SortIcon({
  active,
  dir,
}: {
  active: boolean;
  dir: SortDir;
}) {
  if (!active)
    return <ArrowUpDown className="w-3.5 h-3.5 text-muted-foreground/50" />;
  return dir === "asc" ? (
    <ChevronUp className="w-3.5 h-3.5 text-primary" />
  ) : (
    <ChevronDown className="w-3.5 h-3.5 text-primary" />
  );
}

function CategoryBadge({ category }: { category: string }) {
  const color = CATEGORY_COLORS[category] ?? "oklch(0.6 0.1 220)";
  const icon = CATEGORY_ICONS[category] ?? "📦";
  return (
    <Badge
      variant="outline"
      className="gap-1 border-0 text-[0.75rem] font-medium px-2 py-0.5"
      style={{
        backgroundColor: `${color}22`,
        color,
        borderColor: `${color}44`,
      }}
    >
      <span className="text-[0.85rem]">{icon}</span>
      {category}
    </Badge>
  );
}

export function ExpenseTable({
  expenses,
  isLoading,
  selectedIds,
  onSelectId,
  onSelectAll,
  onEdit,
  onDelete,
  sortField,
  sortDir,
  onSort,
  newlyAddedId,
}: ExpenseTableProps) {
  const allSelected =
    expenses.length > 0 &&
    expenses.every((e) => selectedIds.has(e.id.toString()));
  const someSelected =
    expenses.some((e) => selectedIds.has(e.id.toString())) && !allSelected;

  if (isLoading) {
    return (
      <div data-ocid="expenses.loading_state" className="space-y-2 p-4">
        {["s1", "s2", "s3", "s4", "s5", "s6"].map((k) => (
          <Skeleton key={k} className="h-12 w-full rounded-lg bg-muted/50" />
        ))}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow className="border-border hover:bg-transparent">
            <TableHead className="w-10 pl-4">
              <Checkbox
                data-ocid="expenses.select_all_checkbox"
                checked={allSelected}
                ref={(el) => {
                  if (el) {
                    (
                      el as HTMLButtonElement & {
                        indeterminate?: boolean;
                      }
                    ).indeterminate = someSelected;
                  }
                }}
                onCheckedChange={(v) => onSelectAll(Boolean(v))}
                aria-label="Select all"
              />
            </TableHead>
            <TableHead
              className="cursor-pointer select-none"
              onClick={() => onSort("date")}
              data-ocid="expenses.sort_date"
            >
              <span className="flex items-center gap-1">
                Date <SortIcon active={sortField === "date"} dir={sortDir} />
              </span>
            </TableHead>
            <TableHead
              className="cursor-pointer select-none"
              onClick={() => onSort("category")}
              data-ocid="expenses.sort_category"
            >
              <span className="flex items-center gap-1">
                Category{" "}
                <SortIcon active={sortField === "category"} dir={sortDir} />
              </span>
            </TableHead>
            <TableHead
              className="cursor-pointer select-none text-right"
              onClick={() => onSort("amount")}
              data-ocid="expenses.sort_amount"
            >
              <span className="flex items-center justify-end gap-1">
                Amount{" "}
                <SortIcon active={sortField === "amount"} dir={sortDir} />
              </span>
            </TableHead>
            <TableHead>Description</TableHead>
            <TableHead className="text-right pr-4">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <AnimatePresence initial={false}>
            {expenses.map((expense, i) => {
              const idStr = expense.id.toString();
              const isSelected = selectedIds.has(idStr);
              const isNew = newlyAddedId === idStr;

              return (
                <motion.tr
                  key={idStr}
                  data-ocid={`expenses.item.${i + 1}`}
                  initial={isNew ? { opacity: 0, y: -12 } : false}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25, delay: isNew ? 0 : i * 0.03 }}
                  className={cn(
                    "border-border transition-colors duration-150",
                    isSelected ? "bg-primary/10" : "hover:bg-muted/40",
                  )}
                >
                  <TableCell className="pl-4 w-10">
                    <Checkbox
                      data-ocid={`expenses.checkbox.${i + 1}`}
                      checked={isSelected}
                      onCheckedChange={(v) => onSelectId(idStr, Boolean(v))}
                      aria-label={`Select expense ${i + 1}`}
                    />
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground whitespace-nowrap">
                    {formatDate(expense.date)}
                  </TableCell>
                  <TableCell>
                    <CategoryBadge category={expense.category} />
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm font-semibold text-foreground">
                    {formatCurrency(expense.amount)}
                  </TableCell>
                  <TableCell className="max-w-[200px]">
                    <span
                      className="truncate text-sm text-muted-foreground block"
                      title={expense.description}
                    >
                      {expense.description || (
                        <span className="italic text-muted-foreground/50">
                          —
                        </span>
                      )}
                    </span>
                  </TableCell>
                  <TableCell className="text-right pr-4">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8 hover:text-primary transition-smooth"
                        onClick={() => onEdit(expense)}
                        data-ocid={`expenses.edit_button.${i + 1}`}
                        aria-label="Edit expense"
                      >
                        <Edit2 className="h-3.5 w-3.5" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8 hover:text-destructive transition-smooth"
                        onClick={() => onDelete(expense)}
                        data-ocid={`expenses.delete_button.${i + 1}`}
                        aria-label="Delete expense"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </TableCell>
                </motion.tr>
              );
            })}
          </AnimatePresence>
        </TableBody>
      </Table>
    </div>
  );
}
