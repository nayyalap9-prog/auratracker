import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CATEGORIES, CATEGORY_ICONS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Check, Filter, Search, X } from "lucide-react";

export interface FilterState {
  search: string;
  categories: string[];
  fromDate: string;
  toDate: string;
  minAmount: string;
  maxAmount: string;
}

interface ExpenseFiltersProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  onClear: () => void;
  resultCount: number;
}

export const DEFAULT_FILTERS: FilterState = {
  search: "",
  categories: [],
  fromDate: "",
  toDate: "",
  minAmount: "",
  maxAmount: "",
};

function hasActiveFilters(f: FilterState) {
  return (
    f.search ||
    f.categories.length > 0 ||
    f.fromDate ||
    f.toDate ||
    f.minAmount ||
    f.maxAmount
  );
}

export function ExpenseFilters({
  filters,
  onChange,
  onClear,
  resultCount,
}: ExpenseFiltersProps) {
  function set(patch: Partial<FilterState>) {
    onChange({ ...filters, ...patch });
  }

  function toggleCategory(cat: string) {
    const cats = filters.categories.includes(cat)
      ? filters.categories.filter((c) => c !== cat)
      : [...filters.categories, cat];
    set({ categories: cats });
  }

  const active = hasActiveFilters(filters);

  return (
    <div className="flex flex-col gap-3">
      {/* Top row: search + filter triggers */}
      <div className="flex flex-wrap items-center gap-2">
        {/* Search */}
        <div className="relative flex-1 min-w-[180px] max-w-xs">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          <Input
            type="search"
            placeholder="Search expenses…"
            value={filters.search}
            onChange={(e) => set({ search: e.target.value })}
            className="pl-8 bg-muted/40 border-input text-foreground h-9"
            data-ocid="filters.search_input"
          />
        </div>

        {/* Date range */}
        <div className="flex items-center gap-1">
          <Input
            type="date"
            value={filters.fromDate}
            onChange={(e) => set({ fromDate: e.target.value })}
            className="bg-muted/40 border-input text-foreground h-9 w-[140px] text-sm"
            data-ocid="filters.from_date_input"
            aria-label="From date"
          />
          <span className="text-muted-foreground text-sm">–</span>
          <Input
            type="date"
            value={filters.toDate}
            onChange={(e) => set({ toDate: e.target.value })}
            className="bg-muted/40 border-input text-foreground h-9 w-[140px] text-sm"
            data-ocid="filters.to_date_input"
            aria-label="To date"
          />
        </div>

        {/* Amount range */}
        <div className="flex items-center gap-1">
          <Input
            type="number"
            min="0"
            step="0.01"
            placeholder="Min $"
            value={filters.minAmount}
            onChange={(e) => set({ minAmount: e.target.value })}
            className="bg-muted/40 border-input text-foreground h-9 w-[88px] text-sm"
            data-ocid="filters.min_amount_input"
          />
          <span className="text-muted-foreground text-sm">–</span>
          <Input
            type="number"
            min="0"
            step="0.01"
            placeholder="Max $"
            value={filters.maxAmount}
            onChange={(e) => set({ maxAmount: e.target.value })}
            className="bg-muted/40 border-input text-foreground h-9 w-[88px] text-sm"
            data-ocid="filters.max_amount_input"
          />
        </div>

        {/* Category multi-select */}
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className={cn(
                "h-9 gap-1.5 border-input bg-muted/40 text-sm",
                filters.categories.length > 0 &&
                  "border-primary/60 text-primary",
              )}
              data-ocid="filters.category_popover"
            >
              <Filter className="h-3.5 w-3.5" />
              Category
              {filters.categories.length > 0 && (
                <Badge
                  variant="secondary"
                  className="ml-1 px-1.5 py-0 text-xs bg-primary/20 text-primary"
                >
                  {filters.categories.length}
                </Badge>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent
            className="w-48 p-2 bg-card border-border"
            align="start"
          >
            <Label className="text-xs text-muted-foreground px-1 mb-2 block">
              Filter by category
            </Label>
            <div className="space-y-0.5">
              {CATEGORIES.map((cat) => {
                const selected = filters.categories.includes(cat);
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => toggleCategory(cat)}
                    data-ocid={`filters.category_option.${cat.toLowerCase()}`}
                    className={cn(
                      "w-full flex items-center gap-2 px-2 py-1.5 rounded text-sm transition-smooth",
                      selected
                        ? "bg-primary/15 text-primary"
                        : "hover:bg-muted/60 text-foreground",
                    )}
                  >
                    <span className="text-base">{CATEGORY_ICONS[cat]}</span>
                    <span className="flex-1 text-left">{cat}</span>
                    {selected && <Check className="h-3.5 w-3.5 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </PopoverContent>
        </Popover>

        {/* Clear */}
        {active && (
          <Button
            variant="ghost"
            size="sm"
            className="h-9 gap-1 text-muted-foreground hover:text-foreground"
            onClick={onClear}
            data-ocid="filters.clear_button"
          >
            <X className="h-3.5 w-3.5" />
            Clear filters
          </Button>
        )}

        {/* Count */}
        <span className="ml-auto text-xs text-muted-foreground">
          {resultCount} {resultCount === 1 ? "expense" : "expenses"}
        </span>
      </div>

      {/* Active category chips */}
      {filters.categories.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {filters.categories.map((cat) => (
            <Badge
              key={cat}
              variant="outline"
              className="gap-1 cursor-pointer hover:bg-destructive/10 hover:border-destructive/40 transition-smooth text-xs"
              onClick={() => toggleCategory(cat)}
              data-ocid={`filters.active_category.${cat.toLowerCase()}`}
            >
              {CATEGORY_ICONS[cat]} {cat}
              <X className="h-2.5 w-2.5" />
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
