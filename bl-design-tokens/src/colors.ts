/**
 * BatchLane color palettes — single source of truth for light & dark themes.
 * Shared across all BL ecosystem apps. CSS variables are generated from these
 * values in theme-css.ts. Charts, PDFs, and runtime JS should read colors via
 * getThemeColors(mode). Never hardcode hex in app UI code — import from here.
 */

export type ThemeMode = "light" | "dark";

/** Semantic color tokens shared by both modes (same keys, different values). */
export type ThemeColorToken =
  | "page"
  | "card"
  | "cardElevated"
  | "cardHover"
  | "surfaceMuted"
  | "border"
  | "textPrimary"
  | "textSecondary"
  | "textMuted"
  | "accent"
  | "accentHover"
  | "brand"
  | "brandHover"
  | "success"
  | "warning"
  | "danger"
  | "placeholder"
  | "sidebar"
  | "sidebarText"
  | "sidebarTextMuted"
  | "sidebarActiveBg"
  | "sidebarActiveBorder"
  | "footer"
  | "footerText"
  | "footerTextMuted"
  | "tableHeader"
  | "tableRowHover"
  | "navText"
  | "navMuted"
  | "navHover"
  | "navShadow"
  | "cardShadow"
  | "dropdownShadow"
  | "focusRing"
  | "chartGrid"
  | "chartText";

export type ThemeColorPalette = Record<ThemeColorToken, string>;

/** Light mode — default marketing & portal surfaces */
export const lightColors: ThemeColorPalette = {
  page: "#f8fafc",
  card: "#ffffff",
  cardElevated: "#f1f5f9",
  cardHover: "#f1f5f9",
  surfaceMuted: "#f1f5f9",
  border: "#e2e8f0",
  textPrimary: "#0f172a",
  textSecondary: "#475569",
  textMuted: "#64748b",
  accent: "#2563eb",
  accentHover: "#1d4ed8",
  brand: "#1a2b4a",
  brandHover: "#152238",
  success: "#16a34a",
  warning: "#d97706",
  danger: "#dc2626",
  placeholder: "#64748b",
  sidebar: "#0e0e10",
  sidebarText: "#ececef",
  sidebarTextMuted: "#a1a1aa",
  sidebarActiveBg: "rgba(37, 99, 235, 0.12)",
  sidebarActiveBorder: "#2563eb",
  footer: "#0f172a",
  footerText: "#e2e8f0",
  footerTextMuted: "#94a3b8",
  tableHeader: "#f1f5f9",
  tableRowHover: "#f8fafc",
  navText: "#0f172a",
  navMuted: "#64748b",
  navHover: "#eff6ff",
  navShadow: "0 2px 12px rgba(0, 0, 0, 0.06)",
  cardShadow: "0 1px 3px rgba(0, 0, 0, 0.08)",
  dropdownShadow: "0 10px 40px rgba(0, 0, 0, 0.12)",
  focusRing: "rgba(37, 99, 235, 0.35)",
  chartGrid: "#e2e8f0",
  chartText: "#475569",
};

/** Dark mode — neutral charcoal (BatchLane Design System v2). */
export const darkColors: ThemeColorPalette = {
  page: "#0a0a0b",
  card: "#141416",
  cardElevated: "#1c1c1f",
  cardHover: "#1c1c1f",
  surfaceMuted: "#141416",
  border: "#27272a",
  textPrimary: "#ececef",
  textSecondary: "#a1a1aa",
  textMuted: "#a1a1aa",
  /** Sky — must stay distinct from light accent `#2563eb`. */
  accent: "#38bdf8",
  accentHover: "#7dd3fc",
  brand: "#1e293b",
  brandHover: "#334155",
  success: "#22c55e",
  warning: "#f59e0b",
  danger: "#ef4444",
  placeholder: "#71717a",
  sidebar: "#09090b",
  sidebarText: "#ececef",
  sidebarTextMuted: "#71717a",
  sidebarActiveBg: "rgba(56, 189, 248, 0.12)",
  sidebarActiveBorder: "#38bdf8",
  footer: "#141416",
  footerText: "#ececef",
  footerTextMuted: "#a1a1aa",
  tableHeader: "#141416",
  tableRowHover: "#1c1c1f",
  navText: "#ececef",
  navMuted: "#a1a1aa",
  navHover: "rgba(236, 236, 239, 0.06)",
  navShadow: "0 2px 16px rgba(0, 0, 0, 0.45)",
  cardShadow: "0 2px 8px rgba(0, 0, 0, 0.35)",
  dropdownShadow: "0 16px 48px rgba(0, 0, 0, 0.55)",
  focusRing: "rgba(161, 161, 170, 0.45)",
  chartGrid: "#27272a",
  chartText: "#a1a1aa",
};

export const themeColors: Record<ThemeMode, ThemeColorPalette> = {
  light: lightColors,
  dark: darkColors,
};

export function getThemeColors(mode: ThemeMode): ThemeColorPalette {
  return themeColors[mode];
}
