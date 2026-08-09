/**
 * CSS custom property names for the BatchLane design system.
 * Maps ThemeColorToken → --bl-* variable injected by each app's ThemeVariables.
 */

import type { ThemeColorToken } from "./colors";

/** Runtime CSS variable names (include `--` prefix). */
export const CSS_VAR: Record<ThemeColorToken, string> = {
  page: "--bl-page",
  card: "--bl-card",
  cardElevated: "--bl-card-elevated",
  cardHover: "--bl-card-hover",
  surfaceMuted: "--bl-surface-muted",
  border: "--bl-border",
  textPrimary: "--bl-text-primary",
  textSecondary: "--bl-text-secondary",
  textMuted: "--bl-text-muted",
  accent: "--bl-accent",
  accentHover: "--bl-accent-hover",
  brand: "--bl-brand",
  brandHover: "--bl-brand-hover",
  success: "--bl-success",
  warning: "--bl-warning",
  danger: "--bl-danger",
  placeholder: "--bl-placeholder",
  sidebar: "--bl-sidebar",
  sidebarText: "--bl-sidebar-text",
  sidebarTextMuted: "--bl-sidebar-text-muted",
  sidebarActiveBg: "--bl-sidebar-active-bg",
  sidebarActiveBorder: "--bl-sidebar-active-border",
  footer: "--bl-footer",
  footerText: "--bl-footer-text",
  footerTextMuted: "--bl-footer-text-muted",
  tableHeader: "--bl-table-header",
  tableRowHover: "--bl-table-row-hover",
  navText: "--bl-nav-text",
  navMuted: "--bl-nav-muted",
  navHover: "--bl-nav-hover",
  navShadow: "--bl-nav-shadow",
  cardShadow: "--bl-card-shadow",
  dropdownShadow: "--bl-dropdown-shadow",
  focusRing: "--bl-focus-ring",
  chartGrid: "--bl-chart-grid",
  chartText: "--bl-chart-text",
};

/** Reference a theme token in inline styles or CSS-in-JS: `var(--bl-page)` */
export function cssVar(token: ThemeColorToken): string {
  return `var(${CSS_VAR[token]})`;
}
