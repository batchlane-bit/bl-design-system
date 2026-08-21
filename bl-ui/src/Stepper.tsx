import * as React from "react";

export type StepStatus = "upcoming" | "active" | "done";

export type StepperStep = {
  /** Stable identifier — matches whatever key your step-machine state uses. */
  key: string;
  label: string;
};

const STATUS_CLASS: Record<StepStatus, string> = {
  active: "bg-[var(--bl-accent)] text-white",
  done: "bg-[var(--bl-accent)]/10 text-accent border border-[var(--bl-accent)]/20",
  upcoming: "border border-border bg-[var(--bl-surface-muted)] text-secondary",
};

function resolveStatus(
  step: StepperStep,
  currentKey: string,
  isStepComplete?: (key: string) => boolean,
): StepStatus {
  if (step.key === currentKey) return "active";
  if (isStepComplete?.(step.key)) return "done";
  return "upcoming";
}

export interface StepperProps {
  steps: StepperStep[];
  /** The step key currently being shown/edited. */
  currentKey: string;
  /** Drives the "done" pill state for steps other than the current one. Omit if steps have no notion of completion. */
  isStepComplete?: (key: string) => boolean;
  /** Provide to make steps clickable (jump-to-step navigation). Omit to render a static, non-interactive step list. */
  onStepClick?: (key: string) => void;
  /** Prefix each label with its 1-based position ("1. Fabric"). @default false */
  numbered?: boolean;
  className?: string;
}

/**
 * Shared horizontal step indicator for multi-step flows (wizards, multi-step forms).
 * Replaces ad hoc, independently-reinvented step-nav pills — see DESIGN_ROADMAP.md Phase 2.
 */
export function Stepper({
  steps,
  currentKey,
  isStepComplete,
  onStepClick,
  numbered = false,
  className = "",
}: StepperProps) {
  const clickable = Boolean(onStepClick);

  return (
    <ol className={`flex flex-wrap gap-2 text-xs font-medium ${className}`}>
      {steps.map((step, i) => {
        const status = resolveStatus(step, currentKey, isStepComplete);
        const pillClass = `rounded-full px-3 py-1 transition ${STATUS_CLASS[status]}`;
        const content = numbered ? `${i + 1}. ${step.label}` : step.label;

        return (
          <li key={step.key}>
            {clickable ? (
              <button
                type="button"
                onClick={() => onStepClick!(step.key)}
                aria-current={status === "active" ? "step" : undefined}
                className={pillClass}
              >
                {content}
              </button>
            ) : (
              <span aria-current={status === "active" ? "step" : undefined} className={pillClass}>
                {content}
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
