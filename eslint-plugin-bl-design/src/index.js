import noHardcodedHexColor from "./rules/no-hardcoded-hex-color.js";
import noRawArbitraryTailwind from "./rules/no-raw-arbitrary-tailwind.js";
import noHardcodedTailwindPaletteColor from "./rules/no-hardcoded-tailwind-palette-color.js";

/** @type {import("eslint").ESLint.Plugin} */
const plugin = {
  meta: {
    name: "eslint-plugin-bl-design",
    version: "0.2.0",
  },
  rules: {
    "no-hardcoded-hex-color": noHardcodedHexColor,
    "no-raw-arbitrary-tailwind": noRawArbitraryTailwind,
    "no-hardcoded-tailwind-palette-color": noHardcodedTailwindPaletteColor,
  },
};

/**
 * Flat-config presets. Import in eslint.config.mjs:
 *
 *   import blDesign from "eslint-plugin-bl-design";
 *   export default defineConfig([
 *     ...nextVitals,
 *     ...blDesign.configs.recommended,
 *   ]);
 *
 * `recommended` ships both rules at "warn" — non-breaking for CI while the
 * remaining pre-audit files get cleaned up, but visible in editors and lint
 * output. Escalate to "error" per-repo once a repo's baseline is clean
 * (see CONTRIBUTING.md).
 */
plugin.configs = {
  recommended: [
    {
      plugins: { "bl-design": plugin },
      rules: {
        "bl-design/no-hardcoded-hex-color": "warn",
        "bl-design/no-raw-arbitrary-tailwind": "warn",
        "bl-design/no-hardcoded-tailwind-palette-color": "warn",
      },
    },
  ],
  strict: [
    {
      plugins: { "bl-design": plugin },
      rules: {
        "bl-design/no-hardcoded-hex-color": "error",
        "bl-design/no-raw-arbitrary-tailwind": "error",
        "bl-design/no-hardcoded-tailwind-palette-color": "error",
      },
    },
  ],
};

export default plugin;
