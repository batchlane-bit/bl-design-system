/**
 * BatchLane Theme Design System — shared across all BL ecosystem apps.
 *
 * Usage in components (preferred):
 *   import { tailwind, components } from "@bl/design-tokens";
 *   <div className={tailwind.bgApp}>...</div>
 *   <div className={components.card}>...</div>
 *
 * Usage in charts / runtime JS:
 *   import { getThemeColors, cssVar } from "@bl/design-tokens";
 *   const colors = getThemeColors("dark");
 *
 * Do NOT use bg-white, text-black, or hardcoded hex in UI code.
 * See docs/design-standards.md for the full ecosystem design standards.
 */

export {
  darkColors,
  getThemeColors,
  lightColors,
  themeColors,
  type ThemeColorPalette,
  type ThemeColorToken,
  type ThemeMode,
} from "./colors";

export { CSS_VAR, cssVar } from "./css-vars";
export { generateThemeVariablesCss } from "./theme-css";

import { themeColors, type ThemeMode } from "./colors";

/** Standard motion for theme-aware surfaces */
export const transition =
  "transition-[background-color,color,border-color,box-shadow] duration-200";

/* ── Tailwind utility class tokens (map to @theme in tailwind-theme.css) ───── */

export const tailwind = {
  bgApp: "bg-app",
  bgPage: "bg-page",
  bgCard: "bg-card",
  bgElevated: "bg-elevated",
  bgCardElevated: "bg-card-elevated",
  bgSidebar: "bg-sidebar",
  textSidebar: "text-sidebar-text",
  textSidebarMuted: "text-sidebar-muted",

  textPrimary: "text-primary",
  textSecondary: "text-secondary",
  textMuted: "text-muted",
  textAccent: "text-accent",
  textBrand: "text-brand",
  textSuccess: "text-success",
  textWarning: "text-warning",
  textDanger: "text-danger",

  borderDefault: "border-border",
  borderAccent: "border-accent",

  ringFocus: "ring-[var(--bl-focus-ring)]",
  shadowCard: "shadow-[var(--bl-card-shadow)]",
  shadowDropdown: "shadow-[var(--bl-dropdown-shadow)]",
} as const;

/* ── Composed component patterns ─────────────────────────────────────────── */

export const components = {
  page: `${tailwind.bgApp} ${tailwind.textPrimary} ${transition}`,
  navbar: `sticky top-0 z-50 border-b ${tailwind.borderDefault} ${tailwind.bgCard}/95 backdrop-blur-md supports-[backdrop-filter]:${tailwind.bgCard}/80 ${transition}`,
  footer: `border-t border-border bg-[var(--bl-footer)] text-[var(--bl-footer-text)] ${transition}`,
  sidebar: `${tailwind.bgSidebar} ${tailwind.textSidebar} ${transition}`,

  card: `rounded-xl border ${tailwind.borderDefault} ${tailwind.bgCard} ${tailwind.textPrimary} ${tailwind.shadowCard} ${transition}`,
  cardInteractive: `rounded-xl border ${tailwind.borderDefault} ${tailwind.bgCard} ${tailwind.textPrimary} ${tailwind.shadowCard} ${transition} hover:border-[color-mix(in_srgb,var(--bl-border)_70%,var(--bl-accent)_30%)] hover:shadow-[0_4px_14px_rgba(15,23,42,0.08)] dark:hover:shadow-[0_4px_18px_rgba(0,0,0,0.35)]`,
  cardPadding: `rounded-xl border ${tailwind.borderDefault} ${tailwind.bgCard} ${tailwind.textPrimary} ${tailwind.shadowCard} p-6 ${transition}`,
  elevated: `rounded-xl border ${tailwind.borderDefault} ${tailwind.bgElevated} ${tailwind.textPrimary} ${tailwind.shadowCard} ${transition}`,

  dropdown: `rounded-2xl border ${tailwind.borderDefault} ${tailwind.bgCard} ${tailwind.shadowDropdown} ${transition}`,
  dropdownItem: `block px-4 py-2.5 text-sm ${tailwind.textPrimary} hover:bg-[var(--bl-card-hover)] ${transition}`,
  dropdownItemActive: `block px-4 py-2.5 text-sm font-semibold ${tailwind.textAccent} bg-[var(--bl-nav-hover)] ${transition}`,

  tableHeader: `border-b ${tailwind.borderDefault} bg-[var(--bl-table-header)] text-left ${tailwind.textSecondary}`,
  tableRow: `border-b ${tailwind.borderDefault}/60 ${transition} hover:bg-[var(--bl-table-row-hover)]`,

  sidebarLink: `flex items-center rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-muted hover:bg-white/5 hover:text-sidebar-text ${transition}`,
  sidebarLinkActive: `flex items-center border-l-2 border-accent bg-[var(--bl-sidebar-active-bg)] px-3 py-2.5 text-sm font-medium text-sidebar-text ${transition}`,

  section: `${tailwind.bgApp} py-10 ${tailwind.textPrimary} sm:py-12 ${transition}`,
  sectionAlt: `bg-[var(--bl-surface-muted)] py-10 ${tailwind.textPrimary} sm:py-12 ${transition}`,

  input: `w-full rounded-xl border ${tailwind.borderDefault} ${tailwind.bgCard} px-3 py-2 text-sm ${tailwind.textPrimary} placeholder:${tailwind.textMuted} focus:border-accent focus:outline-none focus:ring-2 ${tailwind.ringFocus} ${transition} disabled:${tailwind.bgElevated} disabled:${tailwind.textSecondary}`,

  /**
   * headingPage must stay visually >= headingSection at every breakpoint —
   * a page title rendering smaller than a section heading beneath it is a
   * hierarchy bug. font-bold + the larger scale step keeps that true; if
   * you touch either token, verify the ordering still holds sm/lg/xl.
   */
  headingPage: `text-2xl font-bold ${tailwind.textPrimary} sm:text-3xl`,
  headingSection: `text-xl font-semibold ${tailwind.textPrimary} sm:text-2xl`,
  textLead: `mt-2 ${tailwind.textSecondary}`,
  linkAccent: `text-sm font-semibold ${tailwind.textAccent} hover:text-accent-hover hover:underline ${transition}`,

  /** Primary CTA — accent blue */
  buttonPrimary: `inline-flex items-center justify-center rounded-lg bg-accent px-3 py-2 text-sm font-semibold text-white ${transition} hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--bl-accent)] disabled:cursor-not-allowed disabled:opacity-50`,
  /** Business / checkout CTA — brand navy */
  buttonBrand: `inline-flex items-center justify-center rounded-lg bg-brand px-3 py-2 text-sm font-semibold text-white ${transition} hover:bg-brand-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--bl-accent)] disabled:cursor-not-allowed disabled:opacity-50`,
  /** Secondary CTA — neutral outline */
  buttonSecondary: `inline-flex items-center justify-center rounded-lg border ${tailwind.borderDefault} ${tailwind.bgCard} px-3 py-2 text-sm font-semibold ${tailwind.textPrimary} ${transition} hover:bg-[var(--bl-card-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--bl-accent)]`,

  /** Hero / marketing CTA that must stay light-on-dark band */
  preserveLightSurface: "preserve-light-surface",
} as const;

/** Chart defaults — pass to Recharts / analytics when theme is known */
export function getChartTheme(mode: ThemeMode) {
  const c = themeColors[mode];
  return {
    grid: c.chartGrid,
    text: c.chartText,
    primary: c.textPrimary,
    secondary: c.textSecondary,
    accent: c.accent,
  };
}
