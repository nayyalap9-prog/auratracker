import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface EmptyStateProps {
  icon?: ReactNode;
  heading: string;
  subtext?: string;
  ctaLabel?: string;
  onCta?: () => void;
  className?: string;
}

export function EmptyState({
  icon,
  heading,
  subtext,
  ctaLabel,
  onCta,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center py-16 px-6 text-center",
        className,
      )}
      data-ocid="empty_state"
    >
      {icon && (
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-muted text-3xl">
          {icon}
        </div>
      )}
      <h3 className="font-display text-lg font-semibold text-foreground mb-1">
        {heading}
      </h3>
      {subtext && (
        <p className="text-sm text-muted-foreground max-w-xs mb-5">{subtext}</p>
      )}
      {ctaLabel && onCta && (
        <Button onClick={onCta} data-ocid="empty_state_button">
          {ctaLabel}
        </Button>
      )}
    </div>
  );
}
