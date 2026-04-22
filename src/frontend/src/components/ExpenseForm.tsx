import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useCreateExpense, useUpdateExpense } from "@/hooks/useBackend";
import { CATEGORIES, CATEGORY_ICONS } from "@/lib/constants";
import { dateToTimestamp, timestampToDate } from "@/lib/utils";
import type { Expense } from "@/types/index";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

interface ExpenseFormValues {
  date: string;
  amount: string;
  category: string;
  description: string;
}

interface ExpenseFormProps {
  expense?: Expense;
  onSuccess?: () => void;
  onCancel?: () => void;
}

function toDateInputValue(ts: bigint): string {
  const d = timestampToDate(ts);
  return d.toISOString().split("T")[0];
}

export function ExpenseForm({
  expense,
  onSuccess,
  onCancel,
}: ExpenseFormProps) {
  const createExpense = useCreateExpense();
  const updateExpense = useUpdateExpense();
  const isEditing = !!expense;

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ExpenseFormValues>({
    defaultValues: {
      date: expense
        ? toDateInputValue(expense.date)
        : new Date().toISOString().split("T")[0],
      amount: expense ? (Number(expense.amount) / 100).toFixed(2) : "",
      category: expense?.category ?? "",
      description: expense?.description ?? "",
    },
  });

  async function onSubmit(data: ExpenseFormValues) {
    const amountCents = BigInt(Math.round(Number(data.amount) * 100));
    const dateTs = dateToTimestamp(new Date(data.date));

    try {
      if (isEditing) {
        await updateExpense.mutateAsync({
          id: expense.id,
          input: {
            date: dateTs,
            amount: amountCents,
            category: data.category,
            description: data.description || undefined,
          },
        });
        toast.success("Expense updated", {
          description: `${data.category} · $${data.amount}`,
        });
      } else {
        await createExpense.mutateAsync({
          date: dateTs,
          amount: amountCents,
          category: data.category,
          description: data.description || undefined,
        });
        toast.success("Expense added", {
          description: `${data.category} · $${data.amount}`,
        });
      }
      onSuccess?.();
    } catch {
      toast.error("Something went wrong", { description: "Please try again" });
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {/* Date */}
      <div className="space-y-1.5">
        <Label
          htmlFor="expense-date"
          className="text-sm font-medium text-foreground"
        >
          Date
        </Label>
        <Input
          id="expense-date"
          type="date"
          data-ocid="expense.date_input"
          className="bg-muted/40 border-input text-foreground"
          {...register("date", { required: "Date is required" })}
        />
        {errors.date && (
          <p
            data-ocid="expense.date_field_error"
            className="text-xs text-destructive mt-1"
          >
            {errors.date.message}
          </p>
        )}
      </div>

      {/* Amount */}
      <div className="space-y-1.5">
        <Label
          htmlFor="expense-amount"
          className="text-sm font-medium text-foreground"
        >
          Amount ($)
        </Label>
        <Input
          id="expense-amount"
          type="number"
          step="0.01"
          min="0.01"
          placeholder="0.00"
          data-ocid="expense.amount_input"
          className="bg-muted/40 border-input text-foreground"
          {...register("amount", {
            required: "Amount is required",
            validate: (v) =>
              (!Number.isNaN(Number(v)) && Number(v) > 0) ||
              "Amount must be a positive number",
          })}
        />
        {errors.amount && (
          <p
            data-ocid="expense.amount_field_error"
            className="text-xs text-destructive mt-1"
          >
            {errors.amount.message}
          </p>
        )}
      </div>

      {/* Category */}
      <div className="space-y-1.5">
        <Label className="text-sm font-medium text-foreground">Category</Label>
        <Controller
          name="category"
          control={control}
          rules={{ required: "Category is required" }}
          render={({ field }) => (
            <Select onValueChange={field.onChange} defaultValue={field.value}>
              <SelectTrigger
                data-ocid="expense.category_select"
                className="bg-muted/40 border-input text-foreground"
              >
                <SelectValue placeholder="Select category…" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                {CATEGORIES.map((cat) => (
                  <SelectItem key={cat} value={cat} className="text-foreground">
                    <span className="flex items-center gap-2">
                      <span>{CATEGORY_ICONS[cat]}</span>
                      <span>{cat}</span>
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
        {errors.category && (
          <p
            data-ocid="expense.category_field_error"
            className="text-xs text-destructive mt-1"
          >
            {errors.category.message}
          </p>
        )}
      </div>

      {/* Description */}
      <div className="space-y-1.5">
        <Label
          htmlFor="expense-description"
          className="text-sm font-medium text-foreground"
        >
          Description{" "}
          <span className="text-muted-foreground font-normal">(optional)</span>
        </Label>
        <Textarea
          id="expense-description"
          rows={2}
          placeholder="Add a note…"
          data-ocid="expense.description_textarea"
          className="bg-muted/40 border-input text-foreground resize-none"
          {...register("description")}
        />
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-3 pt-2">
        {onCancel && (
          <Button
            type="button"
            variant="ghost"
            onClick={onCancel}
            data-ocid="expense.cancel_button"
          >
            Cancel
          </Button>
        )}
        <Button
          type="submit"
          disabled={isSubmitting}
          data-ocid="expense.submit_button"
          className="min-w-[100px]"
        >
          {isSubmitting
            ? "Saving…"
            : isEditing
              ? "Save changes"
              : "Add expense"}
        </Button>
      </div>
    </form>
  );
}
