import { S as useParams, U as useNavigate, r as reactExports, j as jsxRuntimeExports, N as Button, m as motion, f as formatCurrency, Q as formatDate } from "./index-CDRn3W-p.js";
import { S as Skeleton, P as Pen, T as Trash2, D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, E as ExpenseForm } from "./dialog-CG2Bs7im.js";
import { B as Badge, A as AlertDialog, c as AlertDialogContent, d as AlertDialogHeader, e as AlertDialogTitle, f as AlertDialogDescription, g as AlertDialogFooter, h as AlertDialogCancel, i as AlertDialogAction } from "./alert-dialog-D6tnxs70.js";
import { e as useAllExpenses, g as useDeleteExpense, C as CATEGORY_COLORS, a as CATEGORY_ICONS } from "./useBackend-qHqfrwoP.js";
import { A as ArrowLeft, T as Tag } from "./tag-3EaPTeLb.js";
import { C as Calendar } from "./calendar-DpKRxezw.js";
import "./input-CpMM5G99.js";
import "./label-d43AZCSc.js";
function DetailField({
  icon: Icon,
  label,
  value
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 p-4 rounded-xl bg-muted/30 border border-border/60", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-0.5 p-2 rounded-lg bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4 text-primary" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground uppercase tracking-wide mb-0.5", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-foreground font-medium", children: value })
    ] })
  ] });
}
function ExpenseDetailPage() {
  const params = useParams({ strict: false });
  const navigate = useNavigate();
  const id = params.id ? BigInt(params.id) : null;
  const { data: allExpenses = [], isLoading } = useAllExpenses();
  const deleteExpense = useDeleteExpense();
  const [showEdit, setShowEdit] = reactExports.useState(false);
  const [showDelete, setShowDelete] = reactExports.useState(false);
  const expense = id ? allExpenses.find((e) => e.id === id) : void 0;
  async function handleDelete() {
    if (!expense) return;
    await deleteExpense.mutateAsync(expense.id);
    navigate({ to: "/expenses" });
  }
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "expense_detail.loading_state",
        className: "max-w-xl mx-auto px-6 py-10 space-y-4",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-48 bg-muted/50" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 w-full bg-muted/50 rounded-xl" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full bg-muted/50 rounded-xl" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full bg-muted/50 rounded-xl" })
        ]
      }
    );
  }
  if (!expense) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "expense_detail.error_state",
        className: "flex flex-col items-center justify-center min-h-[50vh] gap-4",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl", children: "🔍" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-display font-semibold text-foreground", children: "Expense not found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "This expense may have been deleted." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              onClick: () => navigate({ to: "/expenses" }),
              "data-ocid": "expense_detail.back_button",
              className: "gap-2",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" }),
                "Back to Expenses"
              ]
            }
          )
        ]
      }
    );
  }
  const color = CATEGORY_COLORS[expense.category] ?? "oklch(0.6 0.1 220)";
  const icon = CATEGORY_ICONS[expense.category] ?? "📦";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "expense_detail.page",
      className: "max-w-xl mx-auto px-4 sm:px-6 py-8",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, x: -8 },
            animate: { opacity: 1, x: 0 },
            transition: { duration: 0.25 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "ghost",
                size: "sm",
                onClick: () => navigate({ to: "/expenses" }),
                "data-ocid": "expense_detail.back_link",
                className: "gap-1.5 text-muted-foreground hover:text-foreground mb-6 -ml-2",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" }),
                  "All Expenses"
                ]
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.35, delay: 0.05 },
            className: "bg-card border border-border rounded-2xl p-6 mb-6 shadow-subtle",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-subtle",
                    style: { backgroundColor: `${color}22` },
                    children: icon
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "outline",
                      className: "mb-1.5 text-xs border-0 px-2 py-0.5",
                      style: {
                        backgroundColor: `${color}22`,
                        color
                      },
                      children: expense.category
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-3xl font-display font-bold text-foreground", children: formatCurrency(expense.amount) })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    size: "icon",
                    variant: "outline",
                    className: "h-9 w-9 border-border hover:border-primary/60 hover:text-primary transition-smooth",
                    onClick: () => setShowEdit(true),
                    "data-ocid": "expense_detail.edit_button",
                    "aria-label": "Edit expense",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { className: "h-4 w-4" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    size: "icon",
                    variant: "outline",
                    className: "h-9 w-9 border-border hover:border-destructive/60 hover:text-destructive transition-smooth",
                    onClick: () => setShowDelete(true),
                    "data-ocid": "expense_detail.delete_button",
                    "aria-label": "Delete expense",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4" })
                  }
                )
              ] })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.35, delay: 0.12 },
            className: "space-y-3",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                DetailField,
                {
                  icon: Calendar,
                  label: "Date",
                  value: formatDate(expense.date)
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                DetailField,
                {
                  icon: Tag,
                  label: "Category",
                  value: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: icon }),
                    expense.category
                  ] })
                }
              ),
              expense.description && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 p-4 rounded-xl bg-muted/30 border border-border/60", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-0.5 p-2 rounded-lg bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base", children: "📝" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground uppercase tracking-wide mb-0.5", children: "Description" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-relaxed break-words", children: expense.description })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3 rounded-xl border border-border/40 bg-muted/10", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Expense ID" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-mono text-muted-foreground", children: [
                  "#",
                  expense.id.toString()
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: showEdit, onOpenChange: setShowEdit, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          DialogContent,
          {
            className: "bg-card border-border max-w-md",
            "data-ocid": "expense_detail.edit_dialog",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-foreground", children: "Edit Expense" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                ExpenseForm,
                {
                  expense,
                  onSuccess: () => setShowEdit(false),
                  onCancel: () => setShowEdit(false)
                }
              )
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialog, { open: showDelete, onOpenChange: setShowDelete, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          AlertDialogContent,
          {
            className: "bg-card border-border",
            "data-ocid": "expense_detail.delete_dialog",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { className: "font-display text-foreground", children: "Delete this expense?" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogDescription, { className: "text-muted-foreground", children: [
                  "This will permanently remove the",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: expense.category }),
                  " expense of",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: formatCurrency(expense.amount) }),
                  ". This action cannot be undone."
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  AlertDialogCancel,
                  {
                    "data-ocid": "expense_detail.delete_cancel_button",
                    className: "bg-muted/40",
                    children: "Cancel"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  AlertDialogAction,
                  {
                    onClick: handleDelete,
                    "data-ocid": "expense_detail.delete_confirm_button",
                    className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                    children: "Delete expense"
                  }
                )
              ] })
            ]
          }
        ) })
      ]
    }
  );
}
export {
  ExpenseDetailPage as default
};
