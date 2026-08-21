import * as React from "react";

export type BadgeVariant = "neutral" | "accent" | "success" | "warning" | "danger" | "premium";
export type BadgeSize = "sm" | "md";

const VARIANT_CLASS: Record<BadgeVariant, string> = {
  neutral: "bg-[var(--bl-surface-muted)] text-secondary border-border",
  accent: "bg-[var(--bl-accent)]/10 text-accent border-[var(--bl-accent)]/20",
  success: "bg-[var(--bl-success)]/10 text-success border-[var(--bl-success)]/20",
  warning: "bg-[var(--bl-warning)]/10 text-warning border-[var(--bl-warning)]/20",
  danger: "bg-[var(--bl-danger)]/10 text-danger border-[var(--bl-danger)]/20",
  /** Elevated/premium tier — brand navy instead of accent blue, distinct from the other five tones. */
  premium: "bg-[var(--bl-brand)]/10 text-[var(--bl-brand)] border-[var(--bl-brand)]/20",
};

const SIZE_CLASS: Record<BadgeSize, string> = {
  sm: "gap-1 px-2 py-0.5 text-2xs",
  md: "gap-1 px-2.5 py-0.5 text-xs",
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  /** @default "md" — "sm" is for dense contexts like a supplier-card badge row. */
  size?: BadgeSize;
}

/** Ecosystem-standard status chip — replaces ad hoc hardcoded-hex status colors. */
export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ variant = "neutral", size = "md", className = "", children, ...rest }, ref) => {
    const classes = [
      "inline-flex items-center rounded-full border font-medium",
      SIZE_CLASS[size],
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
