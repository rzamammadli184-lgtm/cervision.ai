/**
 * CERVISION MOTION SYSTEM — Design Tokens
 * Single source of truth for all animation values.
 *
 * Three levels:
 *   L1  Micro Interaction   (hover, badge, toggle)
 *   L2  Component Transition (drawer, modal, card)
 *   L3  System Motion       (page, AI, workflow, agent)
 */

// ─────────────────────────────────────────────
// DURATION  (all values in seconds for Framer Motion)
// ─────────────────────────────────────────────
export const DURATION = {
  /** 120ms — immediate UI feedback, badge pulse, dot */
  instant:  0.12,
  /** 160ms — button press, toggle, input focus ring */
  fast:     0.16,
  /** 220ms — hover elevation, row enter, pill morph */
  standard: 0.22,
  /** 320ms — drawer open, modal enter, tab switch */
  emphasis: 0.32,
  /** 480ms — page transition, status machine change */
  slow:     0.48,
  /** 700ms — complex data reveal, AI response unfold */
  complex:  0.70,
} as const;

// ─────────────────────────────────────────────
// EASING  (cubic-bezier arrays for Framer Motion)
// ─────────────────────────────────────────────
export const EASE = {
  /** Standard product ease — most UI transitions */
  standard:   [0.25, 0.46, 0.45, 0.94],
  /** Decelerate — elements entering the screen */
  decelerate: [0.00, 0.00, 0.20, 1.00],
  /** Accelerate — elements leaving the screen */
  accelerate: [0.40, 0.00, 1.00, 1.00],
  /** Crisp spring feel — interactive targets, buttons */
  snappy:     [0.34, 1.30, 0.64, 1.00],
  /** Linear — progress bars, counters */
  linear:     [0.00, 0.00, 1.00, 1.00],
} as const;

// ─────────────────────────────────────────────
// DISTANCE  (in px — for translate Y/X)
// ─────────────────────────────────────────────
export const DISTANCE = {
  micro:    4,
  small:    8,
  standard: 16,
  medium:   24,
  large:    40,
} as const;

// ─────────────────────────────────────────────
// STAGGER  (delay between sequential children, seconds)
// ─────────────────────────────────────────────
export const STAGGER = {
  /** Dense table rows, small badges */
  tight:    0.03,
  /** KPI cards, small grid items */
  standard: 0.06,
  /** Major section reveals */
  loose:    0.10,
} as const;

// ─────────────────────────────────────────────
// OPACITY
// ─────────────────────────────────────────────
export const OPACITY = {
  hidden:  0,
  dim:     0.4,
  muted:   0.6,
  visible: 1,
} as const;

// ─────────────────────────────────────────────
// PRE-BUILT VARIANT SETS  (for motion.div variants)
// ─────────────────────────────────────────────

/** Fade + slide up — standard page/card entrance */
export const fadeUp = {
  hidden:  { opacity: 0, y: DISTANCE.standard },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.emphasis, ease: EASE.decelerate },
  },
};

/** Fade only — overlay backdrops, subtle reveals */
export const fadeIn = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: DURATION.standard, ease: EASE.standard } },
  exit:    { opacity: 0, transition: { duration: DURATION.fast,     ease: EASE.accelerate } },
};

/** Slide in from right — drawers, slide-overs */
export const slideRight = {
  hidden:  { opacity: 0, x: DISTANCE.large },
  visible: {
    opacity: 1, x: 0,
    transition: { duration: DURATION.emphasis, ease: EASE.decelerate },
  },
  exit: {
    opacity: 0, x: DISTANCE.large,
    transition: { duration: DURATION.standard, ease: EASE.accelerate },
  },
};

/** Scale + fade — modals, command palette */
export const scaleIn = {
  hidden:  { opacity: 0, scale: 0.97, y: -DISTANCE.micro },
  visible: {
    opacity: 1, scale: 1, y: 0,
    transition: { duration: DURATION.standard, ease: EASE.decelerate },
  },
  exit: {
    opacity: 0, scale: 0.97,
    transition: { duration: DURATION.fast, ease: EASE.accelerate },
  },
};

/** Stagger container — KPI grids, table rows, nav items */
export const staggerContainer = (stagger = STAGGER.standard, delayChildren = 0) => ({
  hidden:  {},
  visible: { transition: { staggerChildren: stagger, delayChildren } },
});

/** Activity list item entering timeline */
export const activityEnter = {
  hidden:  { opacity: 0, x: -DISTANCE.small, height: 0 },
  visible: {
    opacity: 1, x: 0, height: "auto",
    transition: { duration: DURATION.standard, ease: EASE.decelerate },
  },
};
