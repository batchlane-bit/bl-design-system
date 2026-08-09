import * as React from "react";

export type BadgeVariant = "neutral" | "accent" | "success" | "warning" | "danger";

const VARIANT_CLASS: Record<BadgeVariant, string> = {
  neutral: "bg-[var(--bl-surface-muted)] text-secondary border-border",
  accent: "bg-[var(--bl-accent)]/10 text-accent border-[var(--bl-accent)]/20",
  success: "bg-[var(--bl-success)]/10 text-success border-[var(--bl-success)]/20",
  warning: "bg-[var(--bl-warning)]/10 text-warning border-[var(--bl-warning)]/20",
  danger: "bg-[var(--bl-danger)]/10 text-danger border-[var(--bl-danger)]/20",
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

/** Ecosystem-standard status chip — replaces ad hoc hardcoded-hex status colors. */
export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ variant = "neutral", className = "", children, ...rest }, ref) => {
    const classes = [
      "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium",
      VARIANT_CLASS[variant],
      className,
    ]
      .filter(Boolean)
      .join(" ");
    return (
      <span ref={ref} className={classes} {...rest}>
        {children}
      </span>
    );
  }
);
Badge.displayName = "Badge";
