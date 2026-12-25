import { defineConfig } from "unocss";

// Merged by Slidev with its own config. Colour names are the product's colour roles.
export default defineConfig({
  theme: {
    colors: {
      canvas: "var(--color-canvas)",
      surface: { DEFAULT: "var(--color-surface)", elevated: "var(--color-surface-elevated)" },
      "on-surface": {
        DEFAULT: "var(--color-on-surface)",
        secondary: "var(--color-on-surface-secondary)",
        muted: "var(--color-on-surface-muted)",
      },
      "border-subtle": "var(--color-border-subtle)",
      "border-strong": "var(--color-border-strong)",
      primary: "var(--color-primary)",
      interactive: "var(--color-interactive)",
    },
    fontFamily: {
      display: "var(--font-display)",
      sans: "var(--font-body)",
      mono: "var(--font-mono)",
    },
  },
  shortcuts: {
    "text-primary": "text-[var(--color-primary)]",
    "bg-primary": "bg-[var(--color-primary)]",
    "border-primary": "border-[var(--color-primary)]",
  },
});
