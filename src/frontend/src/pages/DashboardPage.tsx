import { BudgetStatusCard } from "@/components/BudgetStatusCard";
import {
  DashboardCard,
  DashboardCardSkeleton,
} from "@/components/DashboardCard";
import { TopCategoriesCard } from "@/components/TopCategoriesCard";
import { CategoryPieChart } from "@/components/charts/CategoryPieChart";
import { MonthlyTrendChart } from "@/components/charts/MonthlyTrendChart";
import { SpendingTrendChart } from "@/components/charts/SpendingTrendChart";
import {
  useAllExpenses,
  useBudgetSettings,
  useExpenses,
  useMonthlyTotal,
  useSpendingBreakdown,
} from "@/hooks/useBackend";
import { CATEGORY_ICONS } from "@/lib/constants";
import { currentMonthYear, formatCurrency } from "@/lib/utils";
import type { Expense } from "@/types/index";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Lightbulb,
  Receipt,
  Tag,
  Target,
  TrendingDown,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";

// ─── Month navigation helpers ─────────────────────────────────────────────────

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function addMonths(month: number, year: number, delta: number) {
  let m = month - 1 + delta;
  let y = year;
  y += Math.floor(m / 12);
  m = ((m % 12) + 12) % 12;
  return { month: m + 1, year: y };
}

// ─── Insight generation ───────────────────────────────────────────────────────

interface Insight {
  icon: React.ReactNode;
  label: string;
  color: "teal" | "gold" | "red";
}

function buildInsights(
  currentTotal: bigint,
  prevTotal: bigint,
  breakdown: { category: string; total: bigint }[],
  budget: bigint | undefined,
): Insight[] {
  const insights: Insight[] = [];
  const cur = Number(currentTotal);
  const prev = Number(prevTotal);

  if (prev > 0) {
    const diff = ((cur - prev) / prev) * 100;
    if (diff > 0) {
      insights.push({
        icon: <TrendingUp className="w-4 h-4" />,
        label: `You spent ${diff.toFixed(0)}% more than last month`,
        color: "red",
      });
    } else {
      insights.push({
        icon: <TrendingDown className="w-4 h-4" />,
        label: `You spent ${Math.abs(diff).toFixed(0)}% less than last month`,
        color: "teal",
      });
    }
  }

  const top = breakdown[0];
  if (top) {
    const icon = CATEGORY_ICONS[top.category] ?? "📦";
    insights.push({
      icon: <span className="text-base">{icon}</span>,
      label: `${top.category} is your top category at ${formatCurrency(top.total)}`,
      color: "gold",
    });
  }

  if (budget && budget > 0n) {
    const capNum = Number(budget);
    const pct = cur / capNum;
    if (pct < 1) {
      insights.push({
        icon: <Target className="w-4 h-4" />,
        label: `You're ${((1 - pct) * 100).toFixed(0)}% under your monthly budget`,
        color: "teal",
      });
    } else {
      insights.push({
        icon: <Target className="w-4 h-4" />,
        label: `You've exceeded your monthly budget by ${formatCurrency(BigInt(Math.round(cur - capNum)))}`,
        color: "red",
      });
    }
  }

  return insights.slice(0, 3);
}

// ─── 6-month trend builder ────────────────────────────────────────────────────

function build6MonthData(
  allExpenses: Expense[],
  curMonth: number,
  curYear: number,
) {
  const months = Array.from({ length: 6 }, (_, i) => {
    const offset = -(5 - i);
    return addMonths(curMonth, curYear, offset);
  });

  return months.map(({ month, year }) => {
    const total = allExpenses
      .filter((e) => {
        const d = new Date(Number(e.date / 1_000_000n));
        return d.getMonth() + 1 === month && d.getFullYear() === year;
      })
      .reduce((sum, e) => sum + Number(e.amount), 0);
    return { month: MONTH_NAMES[month - 1].slice(0, 3), total };
  });
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function DashboardPage() {
  const [curMonth, curYear] = currentMonthYear();
  const [selectedMonth, setSelectedMonth] = useState(Number(curMonth));
  const [selectedYear, setSelectedYear] = useState(Number(curYear));

  const selM = BigInt(selectedMonth);
  const selY = BigInt(selectedYear);
  const prev = addMonths(selectedMonth, selectedYear, -1);

  const { data: expenses, isLoading: exLoading } = useExpenses([selM, selY]);
  const { data: prevExpenses } = useExpenses([
    BigInt(prev.month),
    BigInt(prev.year),
  ]);
  const { data: monthlyTotal, isLoading: totalLoading } = useMonthlyTotal(
    selM,
    selY,
  );
  const { data: breakdown, isLoading: breakLoading } = useSpendingBreakdown(
    selM,
    selY,
  );
  const { data: budgetSettings, isLoading: budgetLoading } =
    useBudgetSettings();
  const { data: allExpenses = [] } = useAllExpenses();

  const isLoading = exLoading || totalLoading || breakLoading || budgetLoading;

  const sortedBreakdown = useMemo(
    () =>
      [...(breakdown ?? [])].sort((a, b) => Number(b.total) - Number(a.total)),
    [breakdown],
  );

  const prevTotal = useMemo(
    () => (prevExpenses ?? []).reduce((s, e) => s + e.amount, 0n),
    [prevExpenses],
  );

  const topCategory = sortedBreakdown[0];
  const transactionCount = expenses?.length ?? 0;
  const monthTotal = monthlyTotal ?? 0n;
  const cap = budgetSettings?.monthlyCap;

  const insights = useMemo(
    () => buildInsights(monthTotal, prevTotal, sortedBreakdown, cap),
    [monthTotal, prevTotal, sortedBreakdown, cap],
  );

  const trendData = useMemo(
    () => build6MonthData(allExpenses, Number(curMonth), Number(curYear)),
    [allExpenses, curMonth, curYear],
  );

  const noExpenses = !isLoading && (expenses?.length ?? 0) === 0;

  const isCurrentOrFuture =
    selectedYear > Number(curYear) ||
    (selectedYear === Number(curYear) && selectedMonth >= Number(curMonth));

  const goPrev = () => {
    const next = addMonths(selectedMonth, selectedYear, -1);
    setSelectedMonth(next.month);
    setSelectedYear(next.year);
  };
  const goNext = () => {
    if (isCurrentOrFuture) return;
    const next = addMonths(selectedMonth, selectedYear, 1);
    setSelectedMonth(next.month);
    setSelectedYear(next.year);
  };

  const budgetSubtext = cap
    ? Number(monthTotal) > Number(cap)
      ? "Over budget"
      : `${(((Number(cap) - Number(monthTotal)) / Number(cap)) * 100).toFixed(0)}% remaining`
    : "No budget set";

  const budgetColor: "teal" | "gold" | "red" | "muted" = cap
    ? Number(monthTotal) > Number(cap)
      ? "red"
      : "teal"
    : "muted";

  return (
    <div data-ocid="dashboard.page" className="space-y-7">
      {/* ─── Page Header ──────────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col sm:flex-row sm:items-center gap-4"
      >
        <div className="flex-1">
          <h1 className="text-2xl font-display font-bold text-foreground tracking-tight">
            Dashboard
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Your financial overview at a glance
          </p>
        </div>

        {/* Month Selector */}
        <div
          data-ocid="dashboard.month-selector"
          className="flex items-center gap-2 bg-card border border-border rounded-lg px-3 py-2"
        >
          <button
            data-ocid="dashboard.pagination_prev"
            onClick={goPrev}
            className="w-7 h-7 rounded-md flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth"
            aria-label="Previous month"
            type="button"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
          <span className="text-sm font-display font-semibold text-foreground w-28 text-center">
            {MONTH_NAMES[selectedMonth - 1]} {selectedYear}
          </span>
          <button
            data-ocid="dashboard.pagination_next"
            onClick={goNext}
            disabled={isCurrentOrFuture}
            className="w-7 h-7 rounded-md flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth disabled:opacity-30 disabled:cursor-not-allowed"
            aria-label="Next month"
            type="button"
          >
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </motion.div>

      {/* ─── Hero Stat Cards ───────────────────────────────────────────────── */}
      <div
        data-ocid="dashboard.stats.section"
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {isLoading ? (
          <>
            <DashboardCardSkeleton delay={0} />
            <DashboardCardSkeleton delay={0.05} />
            <DashboardCardSkeleton delay={0.1} />
            <DashboardCardSkeleton delay={0.15} />
          </>
        ) : (
          <>
            <DashboardCard
              data-ocid="dashboard.total-month.card"
              title="Total This Month"
              value={formatCurrency(monthTotal)}
              subtext={
                prevTotal > 0n
                  ? Number(monthTotal) > Number(prevTotal)
                    ? "↑ vs last month"
                    : "↓ vs last month"
                  : "First month"
              }
              subtextColor={
                prevTotal > 0n
                  ? Number(monthTotal) > Number(prevTotal)
                    ? "red"
                    : "teal"
                  : "muted"
              }
              icon={<Wallet className="w-4 h-4" />}
              iconBg="bg-primary/10 text-primary"
              delay={0}
            />
            <DashboardCard
              data-ocid="dashboard.budget-status.card"
              title="Budget Status"
              value={
                cap
                  ? `${Math.min((Number(monthTotal) / Number(cap)) * 100, 999).toFixed(0)}%`
                  : "—"
              }
              subtext={budgetSubtext}
              subtextColor={budgetColor}
              icon={<Target className="w-4 h-4" />}
              iconBg={
                Number(monthTotal) > Number(cap ?? 0n) && cap
                  ? "bg-destructive/10 text-destructive"
                  : "bg-accent/10 text-accent"
              }
              delay={0.06}
            />
            <DashboardCard
              data-ocid="dashboard.top-category.card"
              title="Top Category"
              value={topCategory?.category ?? "—"}
              subtext={
                topCategory ? formatCurrency(topCategory.total) : "No data"
              }
              subtextColor="gold"
              icon={
                <span className="text-base">
                  {topCategory
                    ? (CATEGORY_ICONS[topCategory.category] ?? "📦")
                    : "📊"}
                </span>
              }
              iconBg="bg-accent/10"
              delay={0.12}
            />
            <DashboardCard
              data-ocid="dashboard.transaction-count.card"
              title="Transactions"
              value={String(transactionCount)}
              subtext={
                transactionCount === 1
                  ? "1 expense"
                  : `${transactionCount} expenses`
              }
              subtextColor="muted"
              icon={<Receipt className="w-4 h-4" />}
              iconBg="bg-muted text-muted-foreground"
              delay={0.18}
            />
          </>
        )}
      </div>

      {/* ─── Empty State ───────────────────────────────────────────────────── */}
      {noExpenses && (
        <motion.div
          data-ocid="dashboard.empty_state"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-xl border border-dashed border-border bg-card/60 py-16 flex flex-col items-center gap-4 text-center"
        >
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-3xl">
            💸
          </div>
          <div>
            <h3 className="text-lg font-display font-semibold text-foreground">
              No expenses this month
            </h3>
            <p className="text-sm text-muted-foreground mt-1 max-w-xs">
              Start tracking your spending to unlock insights and analytics.
            </p>
          </div>
          <Link
            to="/expenses"
            data-ocid="dashboard.add-expense.primary_button"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-primary/90 transition-smooth"
          >
            Add your first expense
          </Link>
        </motion.div>
      )}

      {/* ─── Charts Grid ───────────────────────────────────────────────────── */}
      {!noExpenses && !isLoading && (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2">
              <MonthlyTrendChart data={trendData} isLoading={false} />
            </div>
            <CategoryPieChart data={breakdown ?? []} isLoading={breakLoading} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2">
              <SpendingTrendChart
                expenses={expenses ?? []}
                month={selM}
                year={selY}
                isLoading={exLoading}
              />
            </div>
            <BudgetStatusCard
              spent={monthTotal}
              budgetSettings={budgetSettings ?? null}
              isLoading={budgetLoading}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <TopCategoriesCard
              data={breakdown ?? []}
              isLoading={breakLoading}
            />

            {/* ─── Insights ─────────────────────────────────────────────────── */}
            <motion.div
              data-ocid="dashboard.insights.section"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.55,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-xl border border-border bg-card p-5 flex flex-col gap-4"
            >
              <div className="flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-accent" />
                <h3 className="text-sm font-display font-semibold text-foreground">
                  Spending Insights
                </h3>
              </div>

              {insights.length === 0 ? (
                <div className="py-6 text-center text-muted-foreground text-sm">
                  Add more expenses to unlock insights
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {insights.map((insight, idx) => {
                    const colorClass = {
                      teal: "border-primary/20 bg-primary/5 text-primary",
                      gold: "border-accent/20 bg-accent/5 text-accent",
                      red: "border-destructive/20 bg-destructive/5 text-destructive",
                    }[insight.color];

                    return (
                      <motion.div
                        key={insight.label}
                        data-ocid={`dashboard.insight.item.${idx + 1}`}
                        initial={{ opacity: 0, x: 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.4,
                          delay: 0.6 + idx * 0.08,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className={`flex items-start gap-3 p-3 rounded-lg border ${colorClass}`}
                      >
                        <span className="mt-0.5 shrink-0">{insight.icon}</span>
                        <p className="text-sm leading-snug text-foreground">
                          {insight.label}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>
              )}

              <div className="pt-2 border-t border-border flex gap-2 flex-wrap">
                <Link
                  to="/expenses"
                  data-ocid="dashboard.view-expenses.link"
                  className="text-xs font-medium text-primary hover:text-primary/80 transition-smooth flex items-center gap-1"
                >
                  <Tag className="w-3 h-3" />
                  View expenses
                </Link>
                <span className="text-border">·</span>
                <Link
                  to="/budgets"
                  data-ocid="dashboard.view-budgets.link"
                  className="text-xs font-medium text-accent hover:text-accent/80 transition-smooth flex items-center gap-1"
                >
                  <Target className="w-3 h-3" />
                  Manage budget
                </Link>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </div>
  );
}
