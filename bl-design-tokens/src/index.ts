/**
 * @bl/design-tokens — public API
 * Single source of truth for color palettes, CSS variables, and Tailwind
 * theme mapping across every BL ecosystem app.
 *
 * @example
 * import { tailwind, components, getThemeColors } from "@bl/design-tokens";
 */

export {
  components,
  cssVar,
  CSS_VAR,
  darkColors,
  generateThemeVariablesCss,
  getChartTheme,
  getThemeColors,
  lightColors,
  tailwind,
  themeColors,
  transition,
  type ThemeColorPalette,
  type ThemeColorToken,
  type ThemeMode,
} from "./theme";

export type { ThemePreference, PortalType } from "./types";
export { isThemePreference, THEME_PREFERENCES } from "./types";
