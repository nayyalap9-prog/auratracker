import { CATEGORY_COLORS, CATEGORY_ICONS } from "@/lib/constants";
import { formatCurrency } from "@/lib/utils";
import type { CategorySpending } from "@/types/index";
import { motion } from "motion/react";
import { useMemo } from "react";
import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import type { TooltipProps } from "recharts";

interface CategoryPieChartProps {
  data: CategorySpending[];
  isLoading?: boolean;
}

function CustomTooltip({ active, payload }: TooltipProps<number, string>) {
  if (!active || !payload?.length) return null;
  const item = payload[0];
  return (
    <div className="rounded-lg border border-border bg-card px-3 py-2 shadow-elevated text-xs">
      <p className="text-muted-foreground mb-1">
        {CATEGORY_ICONS[item.name ?? ""] ?? "📦"} {item.name}
      </p>
      <p className="font-semibold font-display text-sm text-foreground">
        {formatCurrency(item.value ?? 0)}
      </p>
    </div>
  );
}

function CustomLegend({
  payload,
}: {
  payload?: Array<{ value: string; color: string }>;
}) {
  if (!payload) return null;
  return (
    <div className="flex flex-wrap gap-x-3 gap-y-1.5 justify-center mt-2">
      {payload.map((entry) => (
        <span
          key={entry.value}
          className="flex items-center gap-1 text-xs text-muted-foreground"
        >
          <span
            className="inline-block w-2 h-2 rounded-full shrink-0"
            style={{ background: entry.color }}
          />
          {entry.value}
        </span>
      ))}
    </div>
  );
}

export function CategoryPieChart({ data, isLoading }: CategoryPieChartProps) {
  const top5 = useMemo(
    () =>
      [...data]
        .sort((a, b) => Number(b.total) - Number(a.total))
        .slice(0, 5)
        .map((d) => ({
          name: d.category,
          value: Number(d.total),
          color: CATEGORY_COLORS[d.category] ?? "oklch(0.6 0.1 220)",
        })),
    [data],
  );

  if (isLoading) {
    return (
      <div
        data-ocid="category-pie.loading_state"
        className="rounded-xl border border-border bg-card p-5"
      >
        <div className="h-4 w-44 bg-muted rounded animate-pulse mb-4" />
        <div className="flex justify-center">
          <div className="w-44 h-44 rounded-full bg-muted animate-pulse" />
        </div>
      </div>
    );
  }

  return (
    <motion.div
      data-ocid="category-pie.card"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-xl border border-border bg-card p-5"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-display font-semibold text-foreground">
          Spending by Category
        </h3>
        <span className="text-xs text-muted-foreground">Top 5</span>
      </div>

      {top5.length === 0 ? (
        <div className="h-52 flex items-center justify-center text-sm text-muted-foreground">
          No spending data yet
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <defs>
              {top5.map((entry) => (
                <filter key={entry.name} id={`glow-${entry.name}`}>
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" />
                </filter>
              ))}
            </defs>
            <Pie
              data={top5}
              cx="50%"
              cy="45%"
              innerRadius={52}
              outerRadius={82}
              paddingAngle={3}
              dataKey="value"
              strokeWidth={0}
            >
              {top5.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend content={<CustomLegend />} />
          </PieChart>
        </ResponsiveContainer>
      )}
    </motion.div>
  );
}
