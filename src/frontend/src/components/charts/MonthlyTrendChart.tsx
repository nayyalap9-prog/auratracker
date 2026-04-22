import { formatCurrency } from "@/lib/utils";
import { motion } from "motion/react";
import { useMemo } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { TooltipProps } from "recharts";

interface MonthlyTrendChartProps {
  /** Array of { month: "Jan", total: number } for last 6 months */
  data: { month: string; total: number }[];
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
      <p className="text-muted-foreground mb-1">{label}</p>
      <p className="text-primary font-semibold font-display text-sm">
        {formatCurrency(payload[0].value ?? 0)}
      </p>
    </div>
  );
}

export function MonthlyTrendChart({ data, isLoading }: MonthlyTrendChartProps) {
  const hasData = useMemo(() => data.some((d) => d.total > 0), [data]);

  if (isLoading) {
    return (
      <div
        data-ocid="monthly-trend.loading_state"
        className="rounded-xl border border-border bg-card p-5"
      >
        <div className="h-4 w-40 bg-muted rounded animate-pulse mb-4" />
        <div className="h-48 bg-muted/40 rounded animate-pulse" />
      </div>
    );
  }

  return (
    <motion.div
      data-ocid="monthly-trend.card"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-xl border border-border bg-card p-5"
    >
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-sm font-display font-semibold text-foreground">
          6-Month Spending Trend
        </h3>
        {!hasData && (
          <span className="text-xs text-muted-foreground">No data yet</span>
        )}
      </div>

      <ResponsiveContainer width="100%" height={200}>
        <BarChart
          data={data}
          margin={{ top: 0, right: 4, left: -16, bottom: 0 }}
        >
          <defs>
            <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                stopColor="oklch(0.75 0.15 190)"
                stopOpacity={1}
              />
              <stop
                offset="100%"
                stopColor="oklch(0.75 0.15 190)"
                stopOpacity={0.5}
              />
            </linearGradient>
          </defs>
          <CartesianGrid
            vertical={false}
            stroke="oklch(0.28 0.02 260)"
            strokeDasharray="4 4"
          />
          <XAxis
            dataKey="month"
            tick={{ fill: "oklch(0.55 0.01 260)", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "oklch(0.55 0.01 260)", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `$${(v / 100).toFixed(0)}`}
          />
          <Tooltip
            content={<CustomTooltip />}
            cursor={{ fill: "oklch(0.75 0.15 190 / 0.08)" }}
          />
          <Bar
            dataKey="total"
            fill="url(#barGradient)"
            radius={[4, 4, 0, 0]}
            maxBarSize={40}
          />
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
