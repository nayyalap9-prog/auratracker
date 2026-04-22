import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CATEGORY_COLORS, CATEGORY_ICONS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { useState } from "react";

interface CategoryLimitRowProps {
  category: string;
  limitCents: bigint | null;
  spentCents: bigint;
  formatCurrency: (v: bigint) => string;
  onSave: (category: string, limitCents: bigint) => void;
  onRemove: (category: string) => void;
  isSaving?: boolean;
  index: number;
}

function pctStatus(pct: number) {
  if (pct >= 100)
    return {
      bar: "bg-destructive",
      track: "bg-destructive/10",
      badge: "text-destructive border-destructive/30 bg-destructive/10",
      label: "Exceeded",
    };
  if (pct >= 80)
    return {
      bar: "bg-accent",
      track: "bg-accent/10",
      badge: "text-accent border-accent/30 bg-accent/10",
      label: "Near",
    };
  return {
    bar: "bg-primary",
    track: "bg-primary/10",
    badge: "text-primary border-primary/30 bg-primary/10",
    label: "OK",
  };
}

export function CategoryLimitRow({
  category,
  limitCents,
  spentCents,
  formatCurrency,
  onSave,
  onRemove,
  isSaving,
  index,
}: CategoryLimitRowProps) {
  const [editing, setEditing] = useState(false);
  const [inputVal, setInputVal] = useState(
    limitCents != null ? (Number(limitCents) / 100).toFixed(2) : "",
  );

  const pct =
    limitCents && Number(limitCents) > 0
      ? Math.min((Number(spentCents) / Number(limitCents)) * 100, 100)
      : 0;
  const status = pctStatus(pct);
  const color = CATEGORY_COLORS[category] ?? "oklch(0.6 0.1 220)";
  const icon = CATEGORY_ICONS[category] ?? "📦";

  function handleSave() {
    const dollars = Number.parseFloat(inputVal);
    if (!Number.isNaN(dollars) && dollars > 0) {
      onSave(category, BigInt(Math.round(dollars * 100)));
      setEditing(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") handleSave();
    if (e.key === "Escape") setEditing(false);
  }

  return (
    <div
      data-ocid={`budget.category_row.${index}`}
      className="flex flex-col gap-2 rounded-lg border border-border bg-card/60 p-4 transition-smooth hover:bg-card"
    >
      <div className="flex items-center gap-3">
        {/* Icon dot */}
        <span
          className="flex h-8 w-8 items-center justify-center rounded-lg text-base flex-shrink-0"
          style={{ background: `${color}22` }}
        >
          {icon}
        </span>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-medium text-sm text-foreground font-display truncate">
              {category}
            </span>
            {limitCents != null && (
              <span
                className={cn(
                  "text-xs px-1.5 py-0.5 rounded-full border font-medium",
                  status.badge,
                )}
              >
                {status.label}
              </span>
            )}
          </div>
          <div className="text-xs text-muted-foreground mt-0.5 font-mono">
            {formatCurrency(spentCents)}
            {limitCents != null && <span> / {formatCurrency(limitCents)}</span>}
            {limitCents == null && <span> — no limit set</span>}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 flex-shrink-0">
          {!editing ? (
            <>
              <Button
                size="sm"
                variant="ghost"
                className="h-7 px-2 text-xs text-muted-foreground hover:text-foreground"
                data-ocid={`budget.category_edit_button.${index}`}
                onClick={() => {
                  setInputVal(
                    limitCents != null
                      ? (Number(limitCents) / 100).toFixed(2)
                      : "",
                  );
                  setEditing(true);
                }}
              >
                {limitCents != null ? "Edit" : "Set"}
              </Button>
              {limitCents != null && (
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-7 px-2 text-xs text-muted-foreground hover:text-destructive"
                  data-ocid={`budget.category_remove_button.${index}`}
                  onClick={() => onRemove(category)}
                  disabled={isSaving}
                >
                  Remove
                </Button>
              )}
            </>
          ) : (
            <div className="flex items-center gap-1">
              <span className="text-xs text-muted-foreground">$</span>
              <Input
                type="number"
                min="0"
                step="0.01"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={handleKeyDown}
                className="h-7 w-24 text-xs font-mono"
                data-ocid={`budget.category_limit_input.${index}`}
                autoFocus
              />
              <Button
                size="sm"
                className="h-7 px-2 text-xs"
                data-ocid={`budget.category_save_button.${index}`}
                onClick={handleSave}
                disabled={isSaving}
              >
                Save
              </Button>
              <Button
                size="sm"
                variant="ghost"
                className="h-7 px-2 text-xs"
                data-ocid={`budget.category_cancel_button.${index}`}
                onClick={() => setEditing(false)}
              >
                ✕
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Progress bar — only if limit set */}
      {limitCents != null && (
        <div className={cn("h-1.5 rounded-full overflow-hidden", status.track)}>
          <motion.div
            className={cn("h-full rounded-full", status.bar)}
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.05 }}
          />
        </div>
      )}
    </div>
  );
}
