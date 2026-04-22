import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import type { ReactNode } from "react";

interface DashboardCardProps {
  title: string;
  value: string;
  subtext?: string;
  subtextColor?: "teal" | "gold" | "red" | "muted";
  icon: ReactNode;
  iconBg?: string;
  delay?: number;
  className?: string;
  "data-ocid"?: string;
}

export function DashboardCard({
  title,
  value,
  subtext,
  subtextColor = "muted",
  icon,
  iconBg,
  delay = 0,
  className,
  "data-ocid": dataOcid,
}: DashboardCardProps) {
  const subtextClass = {
    teal: "text-primary",
    gold: "text-accent",
    red: "text-destructive",
    muted: "text-muted-foreground",
  }[subtextColor];

  return (
    <motion.div
      data-ocid={dataOcid}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "relative overflow-hidden rounded-xl border border-border bg-card p-5 flex flex-col gap-4",
        "hover:border-primary/30 transition-smooth group",
        className,
      )}
    >
      {/* Subtle glow on hover */}
      <div className="pointer-events-none absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-smooth bg-primary/[0.03]" />

      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-muted-foreground tracking-wide uppercase text-xs">
          {title}
        </span>
        <div
          className={cn(
            "w-9 h-9 rounded-lg flex items-center justify-center text-base",
            iconBg ?? "bg-primary/10 text-primary",
          )}
        >
          {icon}
        </div>
      </div>

      <div>
        <div className="text-2xl font-display font-bold text-foreground tracking-tight">
          {value}
        </div>
        {subtext && (
          <div className={cn("text-xs mt-1 font-medium", subtextClass)}>
            {subtext}
          </div>
        )}
      </div>
    </motion.div>
  );
}

// ─── Skeleton variant ─────────────────────────────────────────────────────────

export function DashboardCardSkeleton({ delay = 0 }: { delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3, delay }}
      className="rounded-xl border border-border bg-card p-5 flex flex-col gap-4"
    >
      <div className="flex items-center justify-between">
        <div className="h-3 w-24 rounded bg-muted animate-pulse" />
        <div className="w-9 h-9 rounded-lg bg-muted animate-pulse" />
      </div>
      <div className="space-y-2">
        <div className="h-7 w-32 rounded bg-muted animate-pulse" />
        <div className="h-3 w-20 rounded bg-muted animate-pulse" />
      </div>
    </motion.div>
  );
}
