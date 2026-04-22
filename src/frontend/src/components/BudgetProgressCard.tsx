import { cn } from "@/lib/utils";
import { motion } from "motion/react";

interface BudgetProgressCardProps {
  label: string;
  spent: bigint;
  cap: bigint;
  formatCurrency: (v: bigint) => string;
  className?: string;
  "data-ocid"?: string;
}

function getBudgetStatus(pct: number): {
  color: string;
  bg: string;
  badge: string;
  label: string;
} {
  if (pct >= 100)
    return {
      color: "bg-destructive",
      bg: "bg-destructive/10",
      badge: "text-destructive border-destructive/30 bg-destructive/10",
      label: "Exceeded",
    };
  if (pct >= 80)
    return {
      color: "bg-accent",
      bg: "bg-accent/10",
      badge: "text-accent border-accent/30 bg-accent/10",
      label: "Near Limit",
    };
  return {
    color: "bg-primary",
    bg: "bg-primary/10",
    badge: "text-primary border-primary/30 bg-primary/10",
    label: "On Track",
  };
}

export function BudgetProgressCard({
  label,
  spent,
  cap,
  formatCurrency,
  className,
  "data-ocid": ocid,
}: BudgetProgressCardProps) {
  const spentNum = Number(spent);
  const capNum = Number(cap);
  const pct = capNum > 0 ? Math.min((spentNum / capNum) * 100, 100) : 0;
  const remaining = cap - spent;
  const status = getBudgetStatus(pct);

  return (
    <div
      data-ocid={ocid}
      className={cn(
        "rounded-xl border border-border bg-card p-5 flex flex-col gap-3",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-medium text-foreground font-display">
          {label}
        </span>
        <span
          className={cn(
            "text-xs font-medium px-2 py-0.5 rounded-full border",
            status.badge,
          )}
        >
          {status.label}
        </span>
      </div>

      {/* Progress track */}
      <div className={cn("h-2 rounded-full overflow-hidden", status.bg)}>
        <motion.div
          className={cn("h-full rounded-full", status.color)}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        />
      </div>

      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>
          <span className="text-foreground font-semibold font-mono">
            {formatCurrency(spent)}
          </span>{" "}
          spent
        </span>
        <span>
          of{" "}
          <span className="text-foreground font-semibold font-mono">
            {formatCurrency(cap)}
          </span>
        </span>
      </div>

      {remaining > 0n ? (
        <p className="text-xs text-muted-foreground">
          <span className="text-primary font-semibold font-mono">
            {formatCurrency(remaining)}
          </span>{" "}
          remaining
        </p>
      ) : (
        <p className="text-xs text-destructive font-semibold">
          Over budget by {formatCurrency(spent - cap)}
        </p>
      )}
    </div>
  );
}
