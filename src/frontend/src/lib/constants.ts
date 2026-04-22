export const CATEGORIES = [
  "Food",
  "Transport",
  "Utilities",
  "Entertainment",
  "Health",
  "Shopping",
  "Other",
] as const;

export type Category = (typeof CATEGORIES)[number];

export const CATEGORY_COLORS: Record<string, string> = {
  Food: "oklch(0.68 0.2 190)",
  Transport: "oklch(0.65 0.19 120)",
  Utilities: "oklch(0.72 0.17 45)",
  Entertainment: "oklch(0.75 0.18 350)",
  Health: "oklch(0.7 0.16 280)",
  Shopping: "oklch(0.65 0.18 260)",
  Other: "oklch(0.6 0.1 220)",
};

export const CATEGORY_ICONS: Record<string, string> = {
  Food: "🍽️",
  Transport: "🚗",
  Utilities: "⚡",
  Entertainment: "🎭",
  Health: "💊",
  Shopping: "🛍️",
  Other: "📦",
};
