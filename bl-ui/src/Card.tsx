import * as React from "react";
import { components as tokens } from "@bl/design-tokens";

export type CardVariant = "default" | "interactive" | "padded" | "elevated";

const VARIANT_CLASS: Record<CardVariant, string> = {
  default: tokens.card,
  interactive: tokens.cardInteractive,
  padded: tokens.cardPadding,
  elevated: tokens.elevated,
};

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
}

/** Ecosystem-standard card surface — replaces per-component bespoke card classes. */
export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ variant = "default", className = "", children, ...rest }, ref) => {
    const classes = [VARIANT_CLASS[variant], className].filter(Boolean).join(" ");
    return (
      <div ref={ref} className={classes} {...rest}>
        {children}
      </div>
    );
  }
);
Card.displayName = "Card";
