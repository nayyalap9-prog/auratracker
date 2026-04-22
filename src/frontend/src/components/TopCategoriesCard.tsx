import { CATEGORY_COLORS, CATEGORY_ICONS } from "@/lib/constants";
import { formatCurrency } from "@/lib/utils";
import type { CategorySpending } from "@/types/index";
import { motion } from "motion/react";

interface TopCategoriesCardProps {
  data: CategorySpending[];
  isLoading?: boolean;
}

export function TopCategoriesCard({ data, isLoading }: TopCategoriesCardProps) {
  const total = data.reduce((sum, c) => sum + Number(c.total), 0);
  const top5 = [...data]
    .sort((a, b) => Number(b.total) - Number(a.total))
    .slice(0, 5);

  if (isLoading) {
    return (
      <div
        data-ocid="top-categories.loading_state"
        className="rounded-xl border border-border bg-card p-5 flex flex-col gap-4"
      >
        <div className="h-4 w-36 bg-muted rounded animate-pulse" />
        {(["a", "b", "c", "d"] as const).map((k) => (
          <div key={k} className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-muted animate-pulse" />
            <div className="flex-1 space-y-2">
              <div className="h-3 w-24 bg-muted rounded animate-pulse" />
              <div className="h-1.5 w-full bg-muted rounded animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <motion.div
      data-ocid="top-categories.card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-xl border border-border bg-card p-5 flex flex-col gap-4"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-display font-semibold text-foreground">
          Top Categories
        </h3>
        <span className="text-xs text-muted-foreground">This Month</span>
      </div>

      {top5.length === 0 ? (
        <div className="py-6 text-center text-muted-foreground text-sm">
          No spending data yet
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {top5.map((item, idx) => {
            const pct = total > 0 ? (Number(item.total) / total) * 100 : 0;
            const color =
              CATEGORY_COLORS[item.category] ?? "oklch(0.6 0.1 220)";
            const icon = CATEGORY_ICONS[item.category] ?? "📦";
            return (
              <motion.div
                key={item.category}
                data-ocid={`top-categories.item.${idx + 1}`}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.4,
                  delay: 0.45 + idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex items-center gap-3"
              >
                {/* Rank badge */}
                <div
                  className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0"
                  style={{ background: color, color: "#0d0d14" }}
                >
                  {idx + 1}
                </div>

                {/* Icon */}
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-sm shrink-0"
                  style={{ background: `${color}22` }}
                >
                  {icon}
                </div>

                {/* Bar + label */}
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium text-foreground truncate">
                      {item.category}
                    </span>
                    <span className="text-xs text-muted-foreground ml-2 shrink-0">
                      {formatCurrency(item.total)}
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: color }}
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{
                        duration: 0.7,
                        delay: 0.55 + idx * 0.07,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    />
                  </div>
                </div>

                <span className="text-xs text-muted-foreground w-9 text-right shrink-0">
                  {pct.toFixed(0)}%
                </span>
              </motion.div>
            );
          })}
        </div>
      )}
    </motion.div>
  );
}
