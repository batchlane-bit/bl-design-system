import * as React from "react";
import { components as tokens, transition } from "@bl/design-tokens";

export type ButtonVariant =
  | "primary"
  | "brand"
  | "secondary"
  | "inverse"
  | "inverseOutline";
export type ButtonSize = "sm" | "md" | "lg";

/**
 * Inverse variants — for CTAs rendered on dark/brand-colored surfaces (hero
 * sections, marketing bands over `bg-brand` or an image/gradient backdrop)
 * where the default `secondary` (light-card) treatment is illegible.
 * Introduced to replace the `!important`-override pattern components were
 * reaching for when they needed a light-on-dark button.
 */
const BUTTON_INVERSE = `inline-flex items-center justify-center rounded-lg bg-white px-3 py-2 text-sm font-semibold text-brand ${transition} hover:bg-white/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-50`;
const BUTTON_INVERSE_OUTLINE = `inline-flex items-center justify-center rounded-lg border border-white/30 bg-transparent px-3 py-2 text-sm font-semibold text-white ${transition} hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-50`;

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  primary: tokens.buttonPrimary,
  brand: tokens.buttonBrand,
  secondary: tokens.buttonSecondary,
  inverse: BUTTON_INVERSE,
  inverseOutline: BUTTON_INVERSE_OUTLINE,
};

const SIZE_CLASS: Record<ButtonSize, string> = {
  sm: "px-2.5 py-1.5 text-xs",
  md: "", // buttonPrimary/Brand/Secondary already ship px-3 py-2 text-sm as the default
  lg: "px-5 py-2.5 text-base",
};

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Render as a different element (e.g. Next.js Link) while keeping button styling. */
  as?: React.ElementType;
}

/**
 * Ecosystem-standard button. One component, five variants — replaces the
 * pattern of 10+ hand-rolled *Button components per app with divergent
 * padding/radius. Always carries a visible focus-visible ring.
 *
 * primary / brand / secondary — standard surfaces (light or app background).
 * inverse / inverseOutline — dark/brand hero surfaces; use instead of
 * layering `!important` overrides on top of `secondary`.
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", as, className = "", children, ...rest }, ref) => {
    const Comp = (as ?? "button") as React.ElementType;
    const classes = [VARIANT_CLASS[variant], SIZE_CLASS[size], className]
      .filter(Boolean)
      .join(" ");
    return (
      <Comp ref={ref} className={classes} {...rest}>
        {children}
      </Comp>
    );
  }
);
Button.displayName = "Button";
