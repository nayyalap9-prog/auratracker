import { formatCurrency, timestampToDate } from "@/lib/utils";
import type { Expense } from "@/types/index";
import { motion } from "motion/react";
import { useMemo } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { TooltipProps } from "recharts";

interface SpendingTrendChartProps {
  expenses: Expense[];
  month: bigint;
  year: bigint;
  isLoading?: boolean;
}

function CustomTooltip({
  active,
  payload,
  label,
}: TooltipProps<number, string>) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-border bg-card px-3 py-2 shadow-elevated text-xs">
      <p className="text-muted-foreground mb-1">Day {label}</p>
      <p className="font-semibold font-display text-sm text-accent">
        {formatCurrency(payload[0].value ?? 0)}
      </p>
    </div>
  );
}

export function SpendingTrendChart({
  expenses,
  month,
  year,
  isLoading,
}: SpendingTrendChartProps) {
  const data = useMemo(() => {
    const m = Number(month);
    const y = Number(year);
    const daysInMonth = new Date(y, m, 0).getDate();

    // Build daily totals
    const daily: Record<number, number> = {};
    for (const exp of expenses) {
      const d = timestampToDate(exp.date);
      if (d.getMonth() + 1 === m && d.getFullYear() === y) {
        const day = d.getDate();
        daily[day] = (daily[day] ?? 0) + Number(exp.amount);
      }
    }

    // Cumulative
    let cumulative = 0;
    return Array.from({ length: daysInMonth }, (_, i) => {
      cumulative += daily[i + 1] ?? 0;
      return { day: i + 1, cumulative };
    });
  }, [expenses, month, year]);

  if (isLoading) {
    return (
      <div
        data-ocid="spending-trend.loading_state"
        className="rounded-xl border border-border bg-card p-5"
      >
        <div className="h-4 w-40 bg-muted rounded animate-pulse mb-4" />
        <div className="h-44 bg-muted/40 rounded animate-pulse" />
      </div>
    );
  }

  return (
    <motion.div
      data-ocid="spending-trend.card"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-xl border border-border bg-card p-5"
    >
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-sm font-display font-semibold text-foreground">
          Cumulative Daily Spend
        </h3>
        <span className="text-xs text-muted-foreground">This Month</span>
      </div>

      <ResponsiveContainer width="100%" height={190}>
        <AreaChart
          data={data}
          margin={{ top: 0, right: 4, left: -16, bottom: 0 }}
        >
          <defs>
            <linearGradient id="goldGradient" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                stopColor="oklch(0.72 0.17 70)"
                stopOpacity={0.35}
              />
              <stop
                offset="100%"
                stopColor="oklch(0.72 0.17 70)"
                stopOpacity={0.02}
              />
            </linearGradient>
          </defs>
          <CartesianGrid
            vertical={false}
            stroke="oklch(0.28 0.02 260)"
            strokeDasharray="4 4"
          />
          <XAxis
            dataKey="day"
            tick={{ fill: "oklch(0.55 0.01 260)", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            interval={4}
          />
          <YAxis
            tick={{ fill: "oklch(0.55 0.01 260)", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `$${(v / 100).toFixed(0)}`}
          />
          <Tooltip
            content={<CustomTooltip />}
            cursor={{ stroke: "oklch(0.72 0.17 70 / 0.3)" }}
          />
          <Area
            type="monotone"
            dataKey="cumulative"
            stroke="oklch(0.72 0.17 70)"
            strokeWidth={2.5}
            fill="url(#goldGradient)"
            dot={false}
            activeDot={{ r: 4, fill: "oklch(0.72 0.17 70)", strokeWidth: 0 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
