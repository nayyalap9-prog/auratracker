import { j as jsxRuntimeExports, N as Button, a as cn } from "./index-CDRn3W-p.js";
function EmptyState({
  icon,
  heading,
  subtext,
  ctaLabel,
  onCta,
  className
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "flex flex-col items-center justify-center py-16 px-6 text-center",
        className
      ),
      "data-ocid": "empty_state",
      children: [
        icon && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-muted text-3xl", children: icon }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold text-foreground mb-1", children: heading }),
        subtext && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xs mb-5", children: subtext }),
        ctaLabel && onCta && /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: onCta, "data-ocid": "empty_state_button", children: ctaLabel })
      ]
    }
  );
}
export {
  EmptyState as E
};
