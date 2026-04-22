import { j as jsxRuntimeExports, a as cn, m as motion, r as reactExports, N as Button, e as currentMonthYear, W as ue, a2 as LoadingSpinner, f as formatCurrency } from "./index-CDRn3W-p.js";
import { I as Input } from "./input-CpMM5G99.js";
import { a as CATEGORY_ICONS, C as CATEGORY_COLORS, d as useBudgetSettings, b as useMonthlyTotal, c as useSpendingBreakdown, k as useSetCategoryLimit, f as CATEGORIES, l as useSetMonthlyCap } from "./useBackend-qHqfrwoP.js";
import { E as EmptyState } from "./EmptyState-Csi91uo8.js";
import { L as Label } from "./label-d43AZCSc.js";
function getBudgetStatus(pct) {
  if (pct >= 100)
    return {
      color: "bg-destructive",
      bg: "bg-destructive/10",
      badge: "text-destructive border-destructive/30 bg-destructive/10",
      label: "Exceeded"
    };
  if (pct >= 80)
    return {
      color: "bg-accent",
      bg: "bg-accent/10",
      badge: "text-accent border-accent/30 bg-accent/10",
      label: "Near Limit"
    };
  return {
    color: "bg-primary",
    bg: "bg-primary/10",
    badge: "text-primary border-primary/30 bg-primary/10",
    label: "On Track"
  };
}
function BudgetProgressCard({
  label,
  spent,
  cap,
  formatCurrency: formatCurrency2,
  className,
  "data-ocid": ocid
}) {
  const spentNum = Number(spent);
  const capNum = Number(cap);
  const pct = capNum > 0 ? Math.min(spentNum / capNum * 100, 100) : 0;
  const remaining = cap - spent;
  const status = getBudgetStatus(pct);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": ocid,
      className: cn(
        "rounded-xl border border-border bg-card p-5 flex flex-col gap-3",
        className
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground font-display", children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: cn(
                "text-xs font-medium px-2 py-0.5 rounded-full border",
                status.badge
              ),
              children: status.label
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn("h-2 rounded-full overflow-hidden", status.bg), children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: cn("h-full rounded-full", status.color),
            initial: { width: 0 },
            animate: { width: `${pct}%` },
            transition: { duration: 0.7, ease: "easeOut" }
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold font-mono", children: formatCurrency2(spent) }),
            " ",
            "spent"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            "of",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold font-mono", children: formatCurrency2(cap) })
          ] })
        ] }),
        remaining > 0n ? /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-semibold font-mono", children: formatCurrency2(remaining) }),
          " ",
          "remaining"
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-destructive font-semibold", children: [
          "Over budget by ",
          formatCurrency2(spent - cap)
        ] })
      ]
    }
  );
}
function pctStatus(pct) {
  if (pct >= 100)
    return {
      bar: "bg-destructive",
      track: "bg-destructive/10",
      badge: "text-destructive border-destructive/30 bg-destructive/10",
      label: "Exceeded"
    };
  if (pct >= 80)
    return {
      bar: "bg-accent",
      track: "bg-accent/10",
      badge: "text-accent border-accent/30 bg-accent/10",
      label: "Near"
    };
  return {
    bar: "bg-primary",
    track: "bg-primary/10",
    badge: "text-primary border-primary/30 bg-primary/10",
    label: "OK"
  };
}
function CategoryLimitRow({
  category,
  limitCents,
  spentCents,
  formatCurrency: formatCurrency2,
  onSave,
  onRemove,
  isSaving,
  index
}) {
  const [editing, setEditing] = reactExports.useState(false);
  const [inputVal, setInputVal] = reactExports.useState(
    limitCents != null ? (Number(limitCents) / 100).toFixed(2) : ""
  );
  const pct = limitCents && Number(limitCents) > 0 ? Math.min(Number(spentCents) / Number(limitCents) * 100, 100) : 0;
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
  function handleKeyDown(e) {
    if (e.key === "Enter") handleSave();
    if (e.key === "Escape") setEditing(false);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": `budget.category_row.${index}`,
      className: "flex flex-col gap-2 rounded-lg border border-border bg-card/60 p-4 transition-smooth hover:bg-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "flex h-8 w-8 items-center justify-center rounded-lg text-base flex-shrink-0",
              style: { background: `${color}22` },
              children: icon
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-sm text-foreground font-display truncate", children: category }),
              limitCents != null && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: cn(
                    "text-xs px-1.5 py-0.5 rounded-full border font-medium",
                    status.badge
                  ),
                  children: status.label
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground mt-0.5 font-mono", children: [
              formatCurrency2(spentCents),
              limitCents != null && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                " / ",
                formatCurrency2(limitCents)
              ] }),
              limitCents == null && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: " — no limit set" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1 flex-shrink-0", children: !editing ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                variant: "ghost",
                className: "h-7 px-2 text-xs text-muted-foreground hover:text-foreground",
                "data-ocid": `budget.category_edit_button.${index}`,
                onClick: () => {
                  setInputVal(
                    limitCents != null ? (Number(limitCents) / 100).toFixed(2) : ""
                  );
                  setEditing(true);
                },
                children: limitCents != null ? "Edit" : "Set"
              }
            ),
            limitCents != null && /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                variant: "ghost",
                className: "h-7 px-2 text-xs text-muted-foreground hover:text-destructive",
                "data-ocid": `budget.category_remove_button.${index}`,
                onClick: () => onRemove(category),
                disabled: isSaving,
                children: "Remove"
              }
            )
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "$" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "number",
                min: "0",
                step: "0.01",
                value: inputVal,
                onChange: (e) => setInputVal(e.target.value),
                onKeyDown: handleKeyDown,
                className: "h-7 w-24 text-xs font-mono",
                "data-ocid": `budget.category_limit_input.${index}`,
                autoFocus: true
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                className: "h-7 px-2 text-xs",
                "data-ocid": `budget.category_save_button.${index}`,
                onClick: handleSave,
                disabled: isSaving,
                children: "Save"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                variant: "ghost",
                className: "h-7 px-2 text-xs",
                "data-ocid": `budget.category_cancel_button.${index}`,
                onClick: () => setEditing(false),
                children: "✕"
              }
            )
          ] }) })
        ] }),
        limitCents != null && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn("h-1.5 rounded-full overflow-hidden", status.track), children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: cn("h-full rounded-full", status.bar),
            initial: { width: 0 },
            animate: { width: `${pct}%` },
            transition: { duration: 0.6, ease: "easeOut", delay: 0.05 }
          }
        ) })
      ]
    }
  );
}
function deriveBudgetAlerts(breakdown, limits) {
  return limits.map(({ category, limit }) => {
    var _a;
    const spent = ((_a = breakdown.find((b) => b.category === category)) == null ? void 0 : _a.total) ?? 0n;
    const pct = limit > 0n ? Number(spent) / Number(limit) * 100 : 0;
    const type = pct >= 100 ? "exceeded" : pct >= 80 ? "near" : "healthy";
    return { category, pct, spent, limit, type };
  }).filter((a) => a.type !== "healthy").sort((a, b) => b.pct - a.pct);
}
function MonthlyCapForm({
  currentCap,
  monthlySpent
}) {
  const setMonthlyCap = useSetMonthlyCap();
  const [capInput, setCapInput] = reactExports.useState(
    currentCap != null ? (Number(currentCap) / 100).toFixed(2) : ""
  );
  async function handleSave(e) {
    e.preventDefault();
    const dollars = Number.parseFloat(capInput);
    if (Number.isNaN(dollars) || dollars <= 0) {
      ue.error("Enter a valid budget amount.");
      return;
    }
    try {
      await setMonthlyCap.mutateAsync(BigInt(Math.round(dollars * 100)));
      ue.success("Monthly budget cap saved!");
    } catch {
      ue.error("Failed to save budget cap.");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "form",
    {
      onSubmit: handleSave,
      className: "rounded-xl border border-border bg-card p-5 flex flex-col gap-4",
      "data-ocid": "budget.monthly_cap_section",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-sm font-display text-foreground", children: "Monthly Spending Cap" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Set a total monthly limit across all categories." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 items-end", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "monthly-cap",
                className: "text-xs text-muted-foreground mb-1.5 block",
                children: "Cap amount ($)"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm", children: "$" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "monthly-cap",
                  type: "number",
                  min: "0",
                  step: "0.01",
                  placeholder: "e.g. 2000.00",
                  value: capInput,
                  onChange: (e) => setCapInput(e.target.value),
                  className: "pl-7 font-mono",
                  "data-ocid": "budget.monthly_cap_input"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "submit",
              disabled: setMonthlyCap.isPending,
              className: "shrink-0",
              "data-ocid": "budget.monthly_cap_save_button",
              children: setMonthlyCap.isPending ? "Saving…" : "Save"
            }
          )
        ] }),
        currentCap != null && /* @__PURE__ */ jsxRuntimeExports.jsx(
          BudgetProgressCard,
          {
            label: "This Month",
            spent: monthlySpent,
            cap: currentCap,
            formatCurrency,
            "data-ocid": "budget.monthly_progress_card"
          }
        )
      ]
    }
  );
}
function InsightsCard({
  monthlySpent,
  monthlyCap,
  alerts
}) {
  const tips = [];
  if (monthlyCap != null) {
    const remaining = monthlyCap - monthlySpent;
    if (remaining > 0n) {
      tips.push(
        `You have ${formatCurrency(remaining)} left in your monthly budget.`
      );
    } else {
      tips.push(
        `You've exceeded your monthly budget by ${formatCurrency(monthlySpent - monthlyCap)}.`
      );
    }
  }
  for (const a of alerts) {
    if (a.type === "exceeded") {
      tips.push(
        `You exceeded your ${a.category} budget by ${formatCurrency(a.spent - a.limit)}.`
      );
    } else if (a.type === "near") {
      tips.push(
        `${a.category} is at ${Math.round(a.pct)}% of your ${formatCurrency(a.limit)} limit.`
      );
    }
  }
  if (tips.length === 0) {
    tips.push("Your spending looks healthy this month. Great job! 🎉");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-xl border border-border bg-card p-5 flex flex-col gap-3",
      "data-ocid": "budget.insights_card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base", children: "💡" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-sm font-display text-foreground", children: "Spending Insights" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "flex flex-col gap-2", children: tips.map((tip, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "li",
          {
            className: "text-xs text-muted-foreground flex gap-2 items-start",
            "data-ocid": `budget.insight.${i + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-0.5 text-primary", children: "→" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: tip })
            ]
          },
          tip
        )) })
      ]
    }
  );
}
function AlertHistorySection({ alerts }) {
  if (alerts.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "rounded-xl border border-border bg-card p-5 text-center",
        "data-ocid": "budget.alerts_empty_state",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No active budget alerts. You're on track! ✅" })
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-xl border border-border bg-card p-5 flex flex-col gap-3",
      "data-ocid": "budget.alerts_section",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-sm font-display text-foreground", children: "Budget Alerts" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "flex flex-col gap-2", children: alerts.map((alert, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.li,
          {
            "data-ocid": `budget.alert.${i + 1}`,
            initial: { opacity: 0, x: -8 },
            animate: { opacity: 1, x: 0 },
            transition: { delay: i * 0.07 },
            className: `flex items-start gap-3 rounded-lg px-3 py-2.5 border text-xs ${alert.type === "exceeded" ? "border-destructive/30 bg-destructive/10 text-destructive" : "border-accent/30 bg-accent/10 text-accent"}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base leading-none mt-0.5", children: alert.type === "exceeded" ? "🚨" : "⚠️" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: alert.category }),
                " ",
                alert.type === "exceeded" ? `exceeded your ${formatCurrency(alert.limit)} limit this month` : `is at ${Math.round(alert.pct)}% of your ${formatCurrency(alert.limit)} limit this month`
              ] })
            ]
          },
          alert.category
        )) })
      ]
    }
  );
}
function BudgetPage() {
  const [curMonth, curYear] = currentMonthYear();
  const { data: budgetSettings, isLoading: loadingSettings } = useBudgetSettings();
  const { data: monthlySpent = 0n, isLoading: loadingTotal } = useMonthlyTotal(
    curMonth,
    curYear
  );
  const { data: breakdown = [] } = useSpendingBreakdown(curMonth, curYear);
  const setCategoryLimit = useSetCategoryLimit();
  const categoryLimits = (budgetSettings == null ? void 0 : budgetSettings.categoryLimits) ?? [];
  const monthlyCap = budgetSettings == null ? void 0 : budgetSettings.monthlyCap;
  const limitMap = new Map(
    categoryLimits.map((cl) => [cl.category, cl.limit])
  );
  const spentMap = new Map(
    breakdown.map((b) => [b.category, b.total])
  );
  const alerts = deriveBudgetAlerts(breakdown, categoryLimits);
  const firedAlertsRef = reactExports.useRef(/* @__PURE__ */ new Set());
  reactExports.useEffect(() => {
    const key = (label) => `${curMonth}-${curYear}-${label}`;
    if (monthlyCap != null && monthlyCap > 0n) {
      const capPct = Number(monthlySpent) / Number(monthlyCap) * 100;
      const capKey = key("monthly-cap");
      if (capPct >= 100 && !firedAlertsRef.current.has(`${capKey}-error`)) {
        firedAlertsRef.current.add(`${capKey}-error`);
        ue.error(
          `Monthly budget exceeded! You've spent ${Math.round(capPct)}% of your cap.`
        );
      } else if (capPct >= 80 && capPct < 100 && !firedAlertsRef.current.has(`${capKey}-warn`)) {
        firedAlertsRef.current.add(`${capKey}-warn`);
        ue.warning(
          `Monthly budget at ${Math.round(capPct)}% — approaching your cap.`
        );
      }
    }
    for (const alert of alerts) {
      const alertKey = key(alert.category);
      if (alert.type === "exceeded" && !firedAlertsRef.current.has(`${alertKey}-error`)) {
        firedAlertsRef.current.add(`${alertKey}-error`);
        ue.error(
          `${alert.category} budget exceeded! (${Math.round(alert.pct)}% of limit)`
        );
      } else if (alert.type === "near" && !firedAlertsRef.current.has(`${alertKey}-warn`)) {
        firedAlertsRef.current.add(`${alertKey}-warn`);
        ue.warning(
          `${alert.category} is at ${Math.round(alert.pct)}% of your limit.`
        );
      }
    }
  }, [alerts, monthlyCap, monthlySpent, curMonth, curYear]);
  async function handleSaveCategoryLimit(category, limitCents) {
    try {
      await setCategoryLimit.mutateAsync({ category, limit: limitCents });
      ue.success(`${category} limit saved!`);
    } catch {
      ue.error(`Failed to save ${category} limit.`);
    }
  }
  async function handleRemoveCategoryLimit(category) {
    try {
      await setCategoryLimit.mutateAsync({ category, limit: 0n });
      ue.success(`${category} limit removed.`);
    } catch {
      ue.error(`Failed to remove ${category} limit.`);
    }
  }
  const isLoading = loadingSettings || loadingTotal;
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center min-h-[60vh]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, {}) });
  }
  const hasAnySetting = monthlyCap != null || categoryLimits.length > 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4 py-8", "data-ocid": "budget.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: -12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4 },
        className: "mb-8",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display text-foreground", children: "Budget Manager" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Set monthly limits and track your spending against goals." })
        ]
      }
    ),
    !hasAnySetting && /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, scale: 0.97 },
        animate: { opacity: 1, scale: 1 },
        transition: { duration: 0.4 },
        className: "mb-8",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          EmptyState,
          {
            icon: "🎯",
            heading: "No budgets set yet",
            subtext: "Set a monthly cap or category limits to start tracking your spending goals."
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.45, delay: 0.05 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              MonthlyCapForm,
              {
                currentCap: monthlyCap,
                monthlySpent
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.45, delay: 0.12 },
            className: "rounded-xl border border-border bg-card p-5 flex flex-col gap-4",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-sm font-display text-foreground", children: "Category Limits" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Set per-category spending limits for this month." })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "flex flex-col gap-2",
                  "data-ocid": "budget.category_limits_list",
                  children: CATEGORIES.map((cat, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    CategoryLimitRow,
                    {
                      category: cat,
                      limitCents: limitMap.get(cat) ?? null,
                      spentCents: spentMap.get(cat) ?? 0n,
                      formatCurrency,
                      onSave: handleSaveCategoryLimit,
                      onRemove: handleRemoveCategoryLimit,
                      isSaving: setCategoryLimit.isPending,
                      index: i + 1
                    },
                    cat
                  ))
                }
              )
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.45, delay: 0.08 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              InsightsCard,
              {
                monthlySpent,
                monthlyCap,
                alerts
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.45, delay: 0.15 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(AlertHistorySection, { alerts })
          }
        ),
        categoryLimits.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.45, delay: 0.2 },
            className: "rounded-xl border border-border bg-card p-5 flex flex-col gap-3",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-sm font-display text-foreground", children: "Live Category Status" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-3", children: categoryLimits.map((cl, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                BudgetProgressCard,
                {
                  label: `${cl.category}`,
                  spent: spentMap.get(cl.category) ?? 0n,
                  cap: cl.limit,
                  formatCurrency,
                  "data-ocid": `budget.category_progress_card.${i + 1}`
                },
                cl.category
              )) })
            ]
          }
        )
      ] })
    ] })
  ] });
}
export {
  BudgetPage as default
};
