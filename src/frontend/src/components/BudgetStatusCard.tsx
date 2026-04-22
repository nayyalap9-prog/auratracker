import { formatCurrency } from "@/lib/utils";
import type { BudgetSettings } from "@/types/index";
import { AlertTriangle, CheckCircle, TrendingUp } from "lucide-react";
import { motion } from "motion/react";

interface BudgetStatusCardProps {
  spent: bigint;
  budgetSettings: BudgetSettings | null;
  isLoading?: boolean;
}

export function BudgetStatusCard({
  spent,
  budgetSettings,
  isLoading,
}: BudgetStatusCardProps) {
  const cap = budgetSettings?.monthlyCap ?? null;

  if (isLoading) {
    return (
      <div
        data-ocid="budget-status.loading_state"
        className="rounded-xl border border-border bg-card p-5 space-y-4"
      >
        <div className="h-4 w-28 bg-muted rounded animate-pulse" />
        <div className="space-y-2">
          <div className="h-3 w-full bg-muted rounded animate-pulse" />
          <div className="h-3 w-2/3 bg-muted rounded animate-pulse" />
        </div>
      </div>
    );
  }

  if (!cap) {
    return (
      <motion.div
        data-ocid="budget-status.card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-xl border border-dashed border-border bg-card/60 p-5 flex flex-col items-center justify-center gap-3 text-center min-h-[140px]"
      >
        <TrendingUp className="w-7 h-7 text-muted-foreground" />
        <div>
          <p className="text-sm font-medium text-foreground">No budget set</p>
          <p className="text-xs text-muted-foreground mt-0.5">
            Go to Budgets to set a monthly cap
          </p>
        </div>
      </motion.div>
    );
  }

  const spentNum = Number(spent);
  const capNum = Number(cap);
  const pct = Math.min((spentNum / capNum) * 100, 100);
  const isOver = spentNum > capNum;
  const remaining = capNum - spentNum;

  const barColor = isOver
    ? "oklch(0.55 0.2 25)"
    : pct > 80
      ? "oklch(0.72 0.17 45)"
      : "oklch(0.75 0.15 190)";

  return (
    <motion.div
      data-ocid="budget-status.card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-xl border border-border bg-card p-5 flex flex-col gap-4"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-display font-semibold text-foreground">
          Budget Status
        </h3>
        {isOver ? (
          <span
            data-ocid="budget-status.error_state"
            className="flex items-center gap-1 text-xs font-medium text-destructive bg-destructive/10 px-2 py-0.5 rounded-full"
          >
            <AlertTriangle className="w-3 h-3" />
            Over budget
          </span>
        ) : (
          <span className="flex items-center gap-1 text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">
            <CheckCircle className="w-3 h-3" />
            On track
          </span>
        )}
      </div>

      {/* Amounts */}
      <div className="flex items-end justify-between">
        <div>
          <span className="text-2xl font-display font-bold text-foreground">
            {formatCurrency(spent)}
          </span>
          <span className="text-sm text-muted-foreground ml-1">
            / {formatCurrency(cap)}
          </span>
        </div>
        <span
          className={`text-xs font-medium ${isOver ? "text-destructive" : "text-primary"}`}
        >
          {isOver
            ? `${formatCurrency(BigInt(Math.abs(remaining)))} over`
            : `${formatCurrency(BigInt(remaining))} left`}
        </span>
      </div>

      {/* Progress bar */}
      <div className="h-2.5 w-full rounded-full bg-muted overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: barColor }}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      <div className="flex justify-between text-xs text-muted-foreground">
        <span>0%</span>
        <span className="font-medium" style={{ color: barColor }}>
          {pct.toFixed(1)}% used
        </span>
        <span>100%</span>
      </div>
    </motion.div>
  );
}
