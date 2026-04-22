import { BudgetProgressCard } from "@/components/BudgetProgressCard";
import { CategoryLimitRow } from "@/components/CategoryLimitRow";
import { EmptyState } from "@/components/EmptyState";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  useBudgetSettings,
  useMonthlyTotal,
  useSetCategoryLimit,
  useSetMonthlyCap,
  useSpendingBreakdown,
} from "@/hooks/useBackend";
import { CATEGORIES } from "@/lib/constants";
import { currentMonthYear, formatCurrency } from "@/lib/utils";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

// ─── Alert derivation helper ──────────────────────────────────────────────────

interface BudgetAlert {
  category: string;
  pct: number;
  spent: bigint;
  limit: bigint;
  type: "exceeded" | "near" | "healthy";
}

function deriveBudgetAlerts(
  breakdown: Array<{ category: string; total: bigint }>,
  limits: Array<{ category: string; limit: bigint }>,
): BudgetAlert[] {
  return limits
    .map(({ category, limit }) => {
      const spent = breakdown.find((b) => b.category === category)?.total ?? 0n;
      const pct = limit > 0n ? (Number(spent) / Number(limit)) * 100 : 0;
      const type = (pct >= 100 ? "exceeded" : pct >= 80 ? "near" : "healthy") as
        | "exceeded"
        | "near"
        | "healthy";
      return { category, pct, spent, limit, type };
    })
    .filter((a) => a.type !== "healthy")
    .sort((a, b) => b.pct - a.pct);
}

// ─── Monthly Cap Form ─────────────────────────────────────────────────────────

function MonthlyCapForm({
  currentCap,
  monthlySpent,
}: {
  currentCap?: bigint;
  monthlySpent: bigint;
}) {
  const setMonthlyCap = useSetMonthlyCap();
  const [capInput, setCapInput] = useState(
    currentCap != null ? (Number(currentCap) / 100).toFixed(2) : "",
  );

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    const dollars = Number.parseFloat(capInput);
    if (Number.isNaN(dollars) || dollars <= 0) {
      toast.error("Enter a valid budget amount.");
      return;
    }
    try {
      await setMonthlyCap.mutateAsync(BigInt(Math.round(dollars * 100)));
      toast.success("Monthly budget cap saved!");
    } catch {
      toast.error("Failed to save budget cap.");
    }
  }

  return (
    <form
      onSubmit={handleSave}
      className="rounded-xl border border-border bg-card p-5 flex flex-col gap-4"
      data-ocid="budget.monthly_cap_section"
    >
      <div>
        <h3 className="font-semibold text-sm font-display text-foreground">
          Monthly Spending Cap
        </h3>
        <p className="text-xs text-muted-foreground mt-0.5">
          Set a total monthly limit across all categories.
        </p>
      </div>

      <div className="flex gap-2 items-end">
        <div className="flex-1">
          <Label
            htmlFor="monthly-cap"
            className="text-xs text-muted-foreground mb-1.5 block"
          >
            Cap amount ($)
          </Label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">
              $
            </span>
            <Input
              id="monthly-cap"
              type="number"
              min="0"
              step="0.01"
              placeholder="e.g. 2000.00"
              value={capInput}
              onChange={(e) => setCapInput(e.target.value)}
              className="pl-7 font-mono"
              data-ocid="budget.monthly_cap_input"
            />
          </div>
        </div>
        <Button
          type="submit"
          disabled={setMonthlyCap.isPending}
          className="shrink-0"
          data-ocid="budget.monthly_cap_save_button"
        >
          {setMonthlyCap.isPending ? "Saving…" : "Save"}
        </Button>
      </div>

      {currentCap != null && (
        <BudgetProgressCard
          label="This Month"
          spent={monthlySpent}
          cap={currentCap}
          formatCurrency={formatCurrency}
          data-ocid="budget.monthly_progress_card"
        />
      )}
    </form>
  );
}

// ─── Insights Card ────────────────────────────────────────────────────────────

function InsightsCard({
  monthlySpent,
  monthlyCap,
  alerts,
}: {
  monthlySpent: bigint;
  monthlyCap?: bigint;
  alerts: BudgetAlert[];
}) {
  const tips: string[] = [];

  if (monthlyCap != null) {
    const remaining = monthlyCap - monthlySpent;
    if (remaining > 0n) {
      tips.push(
        `You have ${formatCurrency(remaining)} left in your monthly budget.`,
      );
    } else {
      tips.push(
        `You've exceeded your monthly budget by ${formatCurrency(monthlySpent - monthlyCap)}.`,
      );
    }
  }

  for (const a of alerts) {
    if (a.type === "exceeded") {
      tips.push(
        `You exceeded your ${a.category} budget by ${formatCurrency(a.spent - a.limit)}.`,
      );
    } else if (a.type === "near") {
      tips.push(
        `${a.category} is at ${Math.round(a.pct)}% of your ${formatCurrency(a.limit)} limit.`,
      );
    }
  }

  if (tips.length === 0) {
    tips.push("Your spending looks healthy this month. Great job! 🎉");
  }

  return (
    <div
      className="rounded-xl border border-border bg-card p-5 flex flex-col gap-3"
      data-ocid="budget.insights_card"
    >
      <div className="flex items-center gap-2">
        <span className="text-base">💡</span>
        <h3 className="font-semibold text-sm font-display text-foreground">
          Spending Insights
        </h3>
      </div>
      <ul className="flex flex-col gap-2">
        {tips.map((tip, i) => (
          <li
            key={tip}
            className="text-xs text-muted-foreground flex gap-2 items-start"
            data-ocid={`budget.insight.${i + 1}`}
          >
            <span className="mt-0.5 text-primary">→</span>
            <span>{tip}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ─── Alert History ────────────────────────────────────────────────────────────

function AlertHistorySection({ alerts }: { alerts: BudgetAlert[] }) {
  if (alerts.length === 0) {
    return (
      <div
        className="rounded-xl border border-border bg-card p-5 text-center"
        data-ocid="budget.alerts_empty_state"
      >
        <p className="text-sm text-muted-foreground">
          No active budget alerts. You're on track! ✅
        </p>
      </div>
    );
  }

  return (
    <div
      className="rounded-xl border border-border bg-card p-5 flex flex-col gap-3"
      data-ocid="budget.alerts_section"
    >
      <h3 className="font-semibold text-sm font-display text-foreground">
        Budget Alerts
      </h3>
      <ul className="flex flex-col gap-2">
        {alerts.map((alert, i) => (
          <motion.li
            key={alert.category}
            data-ocid={`budget.alert.${i + 1}`}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.07 }}
            className={`flex items-start gap-3 rounded-lg px-3 py-2.5 border text-xs ${
              alert.type === "exceeded"
                ? "border-destructive/30 bg-destructive/10 text-destructive"
                : "border-accent/30 bg-accent/10 text-accent"
            }`}
          >
            <span className="text-base leading-none mt-0.5">
              {alert.type === "exceeded" ? "🚨" : "⚠️"}
            </span>
            <span>
              <span className="font-semibold">{alert.category}</span>{" "}
              {alert.type === "exceeded"
                ? `exceeded your ${formatCurrency(alert.limit)} limit this month`
                : `is at ${Math.round(alert.pct)}% of your ${formatCurrency(alert.limit)} limit this month`}
            </span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function BudgetPage() {
  const [curMonth, curYear] = currentMonthYear();

  const { data: budgetSettings, isLoading: loadingSettings } =
    useBudgetSettings();
  const { data: monthlySpent = 0n, isLoading: loadingTotal } = useMonthlyTotal(
    curMonth,
    curYear,
  );
  const { data: breakdown = [] } = useSpendingBreakdown(curMonth, curYear);

  const setCategoryLimit = useSetCategoryLimit();

  const categoryLimits = budgetSettings?.categoryLimits ?? [];
  const monthlyCap = budgetSettings?.monthlyCap;

  // Build a map for quick lookup
  const limitMap = new Map<string, bigint>(
    categoryLimits.map((cl) => [cl.category, cl.limit]),
  );
  const spentMap = new Map<string, bigint>(
    breakdown.map((b) => [b.category, b.total]),
  );

  const alerts = deriveBudgetAlerts(breakdown, categoryLimits);

  // Fire toast alerts when budget thresholds are crossed
  const firedAlertsRef = useRef<Set<string>>(new Set());
  useEffect(() => {
    const key = (label: string) => `${curMonth}-${curYear}-${label}`;

    // Monthly cap alert
    if (monthlyCap != null && monthlyCap > 0n) {
      const capPct = (Number(monthlySpent) / Number(monthlyCap)) * 100;
      const capKey = key("monthly-cap");
      if (capPct >= 100 && !firedAlertsRef.current.has(`${capKey}-error`)) {
        firedAlertsRef.current.add(`${capKey}-error`);
        toast.error(
          `Monthly budget exceeded! You've spent ${Math.round(capPct)}% of your cap.`,
        );
      } else if (
        capPct >= 80 &&
        capPct < 100 &&
        !firedAlertsRef.current.has(`${capKey}-warn`)
      ) {
        firedAlertsRef.current.add(`${capKey}-warn`);
        toast.warning(
          `Monthly budget at ${Math.round(capPct)}% — approaching your cap.`,
        );
      }
    }

    // Per-category alerts
    for (const alert of alerts) {
      const alertKey = key(alert.category);
      if (
        alert.type === "exceeded" &&
        !firedAlertsRef.current.has(`${alertKey}-error`)
      ) {
        firedAlertsRef.current.add(`${alertKey}-error`);
        toast.error(
          `${alert.category} budget exceeded! (${Math.round(alert.pct)}% of limit)`,
        );
      } else if (
        alert.type === "near" &&
        !firedAlertsRef.current.has(`${alertKey}-warn`)
      ) {
        firedAlertsRef.current.add(`${alertKey}-warn`);
        toast.warning(
          `${alert.category} is at ${Math.round(alert.pct)}% of your limit.`,
        );
      }
    }
  }, [alerts, monthlyCap, monthlySpent, curMonth, curYear]);

  async function handleSaveCategoryLimit(category: string, limitCents: bigint) {
    try {
      await setCategoryLimit.mutateAsync({ category, limit: limitCents });
      toast.success(`${category} limit saved!`);
    } catch {
      toast.error(`Failed to save ${category} limit.`);
    }
  }

  async function handleRemoveCategoryLimit(category: string) {
    // Remove = set to 0 (backend treats 0 as no limit)
    try {
      await setCategoryLimit.mutateAsync({ category, limit: 0n });
      toast.success(`${category} limit removed.`);
    } catch {
      toast.error(`Failed to remove ${category} limit.`);
    }
  }

  const isLoading = loadingSettings || loadingTotal;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <LoadingSpinner />
      </div>
    );
  }

  const hasAnySetting = monthlyCap != null || categoryLimits.length > 0;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8" data-ocid="budget.page">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-8"
      >
        <h1 className="text-2xl font-bold font-display text-foreground">
          Budget Manager
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Set monthly limits and track your spending against goals.
        </p>
      </motion.div>

      {/* Empty state — no budget yet */}
      {!hasAnySetting && (
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <EmptyState
            icon="🎯"
            heading="No budgets set yet"
            subtext="Set a monthly cap or category limits to start tracking your spending goals."
          />
        </motion.div>
      )}

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* ── Left column: settings ── */}
        <div className="flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
          >
            <MonthlyCapForm
              currentCap={monthlyCap}
              monthlySpent={monthlySpent as bigint}
            />
          </motion.div>

          {/* Category limits table */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="rounded-xl border border-border bg-card p-5 flex flex-col gap-4"
          >
            <div>
              <h3 className="font-semibold text-sm font-display text-foreground">
                Category Limits
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Set per-category spending limits for this month.
              </p>
            </div>
            <div
              className="flex flex-col gap-2"
              data-ocid="budget.category_limits_list"
            >
              {CATEGORIES.map((cat, i) => (
                <CategoryLimitRow
                  key={cat}
                  category={cat}
                  limitCents={limitMap.get(cat) ?? null}
                  spentCents={spentMap.get(cat) ?? 0n}
                  formatCurrency={formatCurrency}
                  onSave={handleSaveCategoryLimit}
                  onRemove={handleRemoveCategoryLimit}
                  isSaving={setCategoryLimit.isPending}
                  index={i + 1}
                />
              ))}
            </div>
          </motion.div>
        </div>

        {/* ── Right column: live status ── */}
        <div className="flex flex-col gap-6">
          {/* Insights */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
          >
            <InsightsCard
              monthlySpent={monthlySpent as bigint}
              monthlyCap={monthlyCap}
              alerts={alerts}
            />
          </motion.div>

          {/* Alert history */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15 }}
          >
            <AlertHistorySection alerts={alerts} />
          </motion.div>

          {/* Per-category live status cards — only if limits exist */}
          {categoryLimits.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="rounded-xl border border-border bg-card p-5 flex flex-col gap-3"
            >
              <h3 className="font-semibold text-sm font-display text-foreground">
                Live Category Status
              </h3>
              <div className="flex flex-col gap-3">
                {categoryLimits.map((cl, i) => (
                  <BudgetProgressCard
                    key={cl.category}
                    label={`${cl.category}`}
                    spent={spentMap.get(cl.category) ?? 0n}
                    cap={cl.limit}
                    formatCurrency={formatCurrency}
                    data-ocid={`budget.category_progress_card.${i + 1}`}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
