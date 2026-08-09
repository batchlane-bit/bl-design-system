import * as React from "react";

export type ContainerWidth = "default" | "narrow" | "wide";

const WIDTH_CLASS: Record<ContainerWidth, string> = {
  default: "max-w-7xl",
  narrow: "max-w-3xl",
  wide: "max-w-[1400px]",
};

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  width?: ContainerWidth;
  as?: React.ElementType;
}

/**
 * Ecosystem-standard content container.
 * Replaces the repeated `mx-auto max-w-7xl px-4 sm:px-6 lg:px-8` string that
 * appears independently in every platform's homepage/header/footer components.
 */
export const Container = React.forwardRef<HTMLDivElement, ContainerProps>(
  ({ width = "default", as, className = "", children, ...rest }, ref) => {
    const Comp = (as ?? "div") as React.ElementType;
    const classes = ["mx-auto px-4 sm:px-6 lg:px-8", WIDTH_CLASS[width], className]
      .filter(Boolean)
      .join(" ");
    return (
      <Comp ref={ref} className={classes} {...rest}>
        {children}
      </Comp>
    );
  }
);
Container.displayName = "Container";
