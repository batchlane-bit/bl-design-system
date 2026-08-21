import * as React from "react";
import { components as tokens } from "@bl/design-tokens";
import { Card } from "./Card";
import { Button } from "./Button";

/**
 * Ecosystem-standard empty/error state — see DESIGN_ROADMAP.md Phase 1.
 * global-platform had 2 `loading.tsx` files across ~110 admin routes and
 * zero `error.tsx` anywhere; a stalled or empty fetch on a hand-rolled
 * admin table just renders blank. Pair with Next's `loading.tsx`/`error.tsx`
 * file convention (see packages/README.md) — these are the content for
 * those files and for inline "no results" states inside a page.
 */

export interface StateAction {
  label: string;
  onClick?: () => void;
  href?: string;
  variant?: "primary" | "secondary";
}

/** href actions render as a plain anchor styled with the button tokens directly
 * (rather than Button's polymorphic `as`) to avoid HTMLAnchorElement/HTMLButtonElement
 * prop-typing friction — same visual result, simpler types. */
function StateActions({ actions }: { actions?: StateAction[] }) {
  if (!actions || actions.length === 0) return null;
  return (
    <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
      {actions.map((action) => {
        const buttonClass = action.variant === "primary" ? tokens.buttonPrimary : tokens.buttonSecondary;
        return action.href ? (
          <a key={action.label} href={action.href} className={`${buttonClass} px-2.5 py-1.5 text-xs`}>
            {action.label}
          </a>
        ) : (
          <Button key={action.label} onClick={action.onClick} variant={action.variant ?? "secondary"} size="sm">
            {action.label}
          </Button>
        );
      })}
    </div>
  );
}

function DefaultEmptyIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden>
      <rect x="3.5" y="6" width="17" height="14" rx="2" />
      <path d="M3.5 10h17M8 3.5v3M16 3.5v3" />
    </svg>
  );
}

function DefaultErrorIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden>
      <path d="M12 3.5 21.5 20h-19L12 3.5Z" strokeLinejoin="round" />
      <path d="M12 9.5v4.5" strokeLinecap="round" />
      <circle cx="12" cy="17" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export interface EmptyStateProps {
  /** Defaults to a generic "empty box" icon. Pass null to omit the icon entirely. */
  icon?: React.ReactNode | null;
  title: string;
  description?: string;
  actions?: StateAction[];
  /** Render without the Card wrapper — for embedding inside a table cell/row that already has its own surface. */
  bare?: boolean;
  className?: string;
}

/** No data / no results yet — not an error. */
export function EmptyState({
  icon,
  title,
  description,
  actions,
  bare = false,
  className = "",
}: EmptyStateProps) {
  const content = (
    <div className="flex flex-col items-center px-6 py-10 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--bl-surface-muted)] text-muted">
        {icon === null ? null : (icon ?? <DefaultEmptyIcon />)}
      </div>
      <p className="mt-3 text-sm font-semibold text-primary">{title}</p>
      {description && <p className="mt-1 max-w-sm text-sm text-secondary">{description}</p>}
      <StateActions actions={actions} />
    </div>
  );
  return bare ? (
    <div className={className}>{content}</div>
  ) : (
    <Card variant="default" className={className}>
      {content}
    </Card>
  );
}

export interface ErrorStateProps {
  /** Defaults to a generic warning-triangle icon. Pass null to omit the icon entirely. */
  icon?: React.ReactNode | null;
  title?: string;
  description?: string;
  /** The caught error, if available — never rendered directly (avoids leaking internals); use `description` for user-facing copy. */
  error?: Error & { digest?: string };
  /** Next's error.tsx passes this — wire it straight through to a "Try again" action. */
  reset?: () => void;
  actions?: StateAction[];
  bare?: boolean;
  className?: string;
}

/** A fetch/render failed — distinct from EmptyState so the two are never visually interchangeable. */
export function ErrorState({
  icon,
  title = "Something went wrong",
  description = "This section couldn't load. Try again, or come back in a moment.",
  error,
  reset,
  actions,
  bare = false,
  className = "",
}: ErrorStateProps) {
  const resolvedActions: StateAction[] = reset
    ? [{ label: "Try again", onClick: reset, variant: "primary" }, ...(actions ?? [])]
    : (actions ?? []);
  const content = (
    <div className="flex flex-col items-center px-6 py-10 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--bl-danger)]/10 text-danger">
        {icon === null ? null : (icon ?? <DefaultErrorIcon />)}
      </div>
      <p className="mt-3 text-sm font-semibold text-primary">{title}</p>
      <p className="mt-1 max-w-sm text-sm text-secondary">{description}</p>
      {error?.digest && (
        <p className="mt-1 font-mono text-2xs text-muted">Ref: {error.digest}</p>
      )}
      <StateActions actions={resolvedActions} />
    </div>
  );
  return bare ? (
    <div className={className}>{content}</div>
  ) : (
    <Card variant="default" className={className}>
      {content}
    </Card>
  );
}
