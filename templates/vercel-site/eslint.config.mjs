import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// Colours come from the tokens in src/app/globals.css, so hex values, rgb()/hsl()
// and Tailwind's stock palette (bg-gray-100, text-white...) are errors in src/.
const palette =
  "slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose";
const utilities =
  "bg|text|border|border-[trblxy]|ring|ring-offset|outline|fill|stroke|from|via|to|decoration|divide|placeholder|shadow|accent|caret";
const rawColour = [
  `(^|[^a-z-])(${utilities})-((${palette})-[0-9]|black([^a-z-]|$)|white([^a-z-]|$))`,
  "#[0-9a-fA-F]{3,8}([^0-9a-zA-Z_-]|$)",
  "(rgba?|hsla?|oklch)\\(",
].join("|");
const message =
  "Use a colour token (bg-accent, text-ink-muted, border-hairline...). Add one in src/app/globals.css if none fits.";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["src/**/*.{ts,tsx}"],
    // The social image is drawn outside the page, where CSS variables don't exist
    ignores: ["src/**/*.test.{ts,tsx}", "src/app/opengraph-image.tsx"],
    rules: {
      "no-restricted-syntax": [
        "error",
        { selector: `Literal[value=/${rawColour}/]`, message },
        { selector: `TemplateElement[value.raw=/${rawColour}/]`, message },
      ],
    },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "coverage/**",
    "next-env.d.ts",
    "playwright-report/**",
    "storybook-static/**",
  ]),
]);
