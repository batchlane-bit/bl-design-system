import * as React from "react";
import { Badge, type BadgeSize, type BadgeVariant } from "./Badge";

/**
 * Ecosystem-standard trust/verification badge — replaces india-platform's
 * two disagreeing components (`SupplierTrustScoreBadge.tsx` rendered a 90 as
 * emerald "Trust 90" using an >=85 "excellent" cutoff; `SupplierScoreChip.tsx`
 * rendered the same 90 as yellow "Score 90" using an >=88 cutoff) and
 * uae-platform's raw emoji badges (🔒📦🛡) that didn't match the SVG icon
 * treatment used elsewhere in the app. One component, one threshold table,
 * documented once here instead of re-derived per repo.
 *
 * Built on top of `Badge` (the existing generic status-chip primitive)
 * rather than a parallel pill implementation — adds icon support and the
 * score-tier logic, reuses Badge's token-driven variant classes as-is.
 */

export type TrustBadgeTone = BadgeVariant;
export type TrustBadgeSize = BadgeSize;

export interface TrustBadgeProps {
  label: string;
  tone?: TrustBadgeTone;
  /** Leading icon — pass one of the icons exported below, or your own. Omit for a text-only chip. */
  icon?: React.ReactNode;
  size?: TrustBadgeSize;
  /** Tooltip text (e.g. a longer description of what the badge means). */
  title?: string;
  className?: string;
}

/** Single verification/achievement badge — "VAT Verified", "Trusted Supplier", "Export Ready", etc. */
export function TrustBadge({
  label,
  tone = "neutral",
  icon,
  size = "sm",
  title,
  className = "",
}: TrustBadgeProps) {
  return (
    <Badge variant={tone} size={size} title={title} className={className}>
      {icon}
      {label}
    </Badge>
  );
}

export type TrustScoreTier = "excellent" | "good" | "fair" | "low";

/** Single source of truth for score → tier. Don't re-derive these cutoffs locally. */
export const TRUST_SCORE_TIER_THRESHOLDS: Record<Exclude<TrustScoreTier, "low">, number> = {
  excellent: 85,
  good: 70,
  fair: 50,
};

const TIER_TONE: Record<TrustScoreTier, TrustBadgeTone> = {
  excellent: "success",
  good: "accent",
  fair: "warning",
  low: "danger",
};

export function getTrustScoreTier(score: number): TrustScoreTier {
  if (score >= TRUST_SCORE_TIER_THRESHOLDS.excellent) return "excellent";
  if (score >= TRUST_SCORE_TIER_THRESHOLDS.good) return "good";
  if (score >= TRUST_SCORE_TIER_THRESHOLDS.fair) return "fair";
  return "low";
}

export interface TrustScoreBadgeProps {
  score: number | null | undefined;
  /** Prefix shown before the number, e.g. "Trust" -> "Trust 90". */
  label?: string;
  size?: TrustBadgeSize;
  className?: string;
}

/** The numeric score pill — "Trust 90". Tier/tone/threshold logic lives here once. */
export function TrustScoreBadge({
  score,
  label = "Trust",
  size = "sm",
  className = "",
}: TrustScoreBadgeProps) {
  if (score == null || !Number.isFinite(score)) return null;
  const rounded = Math.round(score);
  const tier = getTrustScoreTier(rounded);
  return (
    <Badge
      variant={TIER_TONE[tier]}
      size={size}
      className={`font-bold ${className}`}
      title={`BatchLane trust score: ${rounded}/100`}
    >
      <span className="opacity-70">{label}</span>
      {rounded}
    </Badge>
  );
}

/* ── Default icon set — small inline SVGs, dependency-free. ─────────────────
 * Replaces uae-platform's raw emoji trust badges (🔒📦🛡). A full ecosystem
 * icon-library migration (lucide-react) is tracked separately in
 * DESIGN_ROADMAP.md Phase 2 — these cover the trust-badge case now without
 * pulling in a new dependency mid-Phase-1. */

export type TrustIconProps = { size?: number; className?: string };

export function ShieldCheckIcon({ size = 12, className = "" }: TrustIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M10 2.5 4 4.7v4.6c0 4 2.6 6.9 6 8.2 3.4-1.3 6-4.2 6-8.2V4.7L10 2.5Z" />
      <path d="m7.3 10 1.9 1.9 3.5-3.8" />
    </svg>
  );
}

export function BadgeCheckIcon({ size = 12, className = "" }: TrustIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="m10 2 1.9 1.5 2.4-.3 1 2.2 2.2 1-.3 2.4L19 10l-1.5 1.9.3 2.4-2.2 1-1 2.2-2.4-.3L10 18l-1.9-1.5-2.4.3-1-2.2-2.2-1 .3-2.4L1 10l1.5-1.9-.3-2.4 2.2-1 1-2.2 2.4.3L10 2Z" />
      <path d="m7 10 2 2 4-4.2" />
    </svg>
  );
}

export function StarBadgeIcon({ size = 12, className = "" }: TrustIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <path d="M10 1.8 12.6 7l5.7.8-4.1 4 1 5.7L10 14.8 4.8 17.5l1-5.7-4.1-4L7.4 7 10 1.8Z" />
    </svg>
  );
}

export function LockIcon({ size = 12, className = "" }: TrustIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <rect x="4.5" y="9" width="11" height="8" rx="1.5" />
      <path d="M6.5 9V6.5a3.5 3.5 0 0 1 7 0V9" />
    </svg>
  );
}

export function BoxCheckIcon({ size = 12, className = "" }: TrustIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M3 6.5 10 3l7 3.5v7L10 17l-7-3.5v-7Z" />
      <path d="M3 6.5 10 10l7-3.5M10 10v7" />
    </svg>
  );
}
