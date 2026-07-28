/** JavaScript-facing references to the CSS design token contract. */
export const designTokens = {
  color: {
    background: "var(--background)",
    foreground: "var(--foreground)",
    primary: "var(--primary)",
    accent: "var(--accent)",
    muted: "var(--muted)",
    border: "var(--border)",
  },
  radius: { sm: "var(--radius-sm)", md: "var(--radius-md)", lg: "var(--radius-lg)" },
  duration: {
    instant: "var(--duration-instant)",
    fast: "var(--duration-fast)",
    normal: "var(--duration-normal)",
    slow: "var(--duration-slow)",
  },
} as const;

export type DesignTokens = typeof designTokens;
