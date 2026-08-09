import * as React from "react";
import { components as tokens } from "@bl/design-tokens";
import { Container, type ContainerWidth } from "./Container";

export interface PageShellProps extends React.HTMLAttributes<HTMLDivElement> {
  containerWidth?: ContainerWidth;
}

/**
 * Ecosystem-standard page wrapper: applies the app background/text tokens
 * and a centered container. Use for new pages instead of hand-rolling
 * `min-h-screen bg-... text-...` per app.
 */
export const PageShell = React.forwardRef<HTMLDivElement, PageShellProps>(
  ({ containerWidth = "default", className = "", children, ...rest }, ref) => {
    const classes = ["min-h-screen", tokens.page, className].filter(Boolean).join(" ");
    return (
      <div ref={ref} className={classes} {...rest}>
        <Container width={containerWidth}>{children}</Container>
      </div>
    );
  }
);
PageShell.displayName = "PageShell";
