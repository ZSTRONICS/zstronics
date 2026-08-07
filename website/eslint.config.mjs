import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Brand handoff: design reference authored in HTML, not built source.
    // Its prototype runtime targets React 17 idioms — never linted or shipped.
    "design_handoff_zstronics_brand/**",
  ]),
]);

export default eslintConfig;
