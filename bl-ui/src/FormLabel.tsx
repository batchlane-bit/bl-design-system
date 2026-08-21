import * as React from "react";

export type FormLabelSize = "xs" | "sm";

const SIZE_CLASS: Record<FormLabelSize, string> = {
  xs: "text-2xs",
  sm: "text-xs",
};

export interface FormLabelProps {
  /** The field's display label text. */
  label: React.ReactNode;
  /** Shows a "*" marker plus a screen-reader-only "(required)" suffix. @default false */
  required?: boolean;
  htmlFor?: string;
  className?: string;
  /** Label text size — matches the two sizes already in use across admin forms. @default "sm" */
  size?: FormLabelSize;
  /** The input/select/textarea to render below the label text, nested inside the same <label>. */
  children?: React.ReactNode;
}

/**
 * Shared field-label wrapper — wraps a label + control the way most forms in this
 * ecosystem already do (`<label className="block space-y-1"><span>...</span><input /></label>`),
 * but adds a consistent required-field indicator instead of each form omitting one independently.
 */
export function FormLabel({ label, required = false, htmlFor, className = "", size = "sm", children }: FormLabelProps) {
  return (
    <label htmlFor={htmlFor} className={`block space-y-1 ${className}`}>
      <span className={`font-medium text-muted ${SIZE_CLASS[size]}`}>
        {label}
        {required ? (
          <>
            <span className="ml-0.5 text-danger" aria-hidden="true">*</span>
            <span className="sr-only"> (required)</span>
          </>
        ) : null}
      </span>
      {children}
    </label>
  );
}
