"use client";

/**
 * CERVISION MOTION PRIMITIVES
 * Reusable, composable motion components that consume motion-tokens.
 * Every animation in the product is built from these primitives.
 */

import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";
import {
  DURATION,
  EASE,
  DISTANCE,
  STAGGER,
  fadeUp,
  fadeIn,
  slideRight,
  scaleIn,
  staggerContainer,
  activityEnter,
} from "@/lib/motion-tokens";

// ─────────────────────────────────────────────
// L1 — MICRO INTERACTIONS
// ─────────────────────────────────────────────

/**
 * FadeIn — standard page/card/section entrance.
 * Replaces the old FadeIn component; respects reduced-motion.
 */
export function FadeIn({
  children,
  delay = 0,
  direction = "up",
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  className?: string;
}) {
  const shouldReduce = useReducedMotion();
  const offset = {
    up:    { y: shouldReduce ? 0 : DISTANCE.standard, x: 0 },
    down:  { y: shouldReduce ? 0 : -DISTANCE.standard, x: 0 },
    left:  { x: shouldReduce ? 0 : DISTANCE.standard, y: 0 },
    right: { x: shouldReduce ? 0 : -DISTANCE.standard, y: 0 },
    none:  { x: 0, y: 0 },
  }[direction];

  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: DURATION.emphasis, delay, ease: EASE.decelerate }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * StaggerContainer + StaggerItem — list/grid stagger entrance.
 */
export function StaggerContainer({
  children,
  className = "",
  stagger = STAGGER.standard,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={staggerContainer(stagger)}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = "" }: { children: ReactNode; className?: string }) {
  const shouldReduce = useReducedMotion();
  return (
    <motion.div
      variants={shouldReduce ? {} : fadeUp}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * HoverCard — subtle depth on hover (border, surface, shadow).
 * Use this wrapper on any interactive card.
 */
export function HoverCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      whileHover={{ y: -2, transition: { duration: DURATION.fast, ease: EASE.snappy } }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * PressButton — subtle scale-down on click for interactive targets.
 */
export function PressButton({ children, className = "", onClick }: { children: ReactNode; className?: string; onClick?: () => void }) {
  return (
    <motion.button
      whileTap={{ scale: 0.97, transition: { duration: DURATION.instant } }}
      className={className}
      onClick={onClick}
    >
      {children}
    </motion.button>
  );
}

// ─────────────────────────────────────────────
// L2 — COMPONENT TRANSITIONS
// ─────────────────────────────────────────────

/**
 * AnimatedDrawer — slide-over from the right. Wraps content in AnimatePresence.
 */
export function AnimatedDrawer({
  isOpen,
  children,
  onClose,
  className = "",
}: {
  isOpen: boolean;
  children: ReactNode;
  onClose: () => void;
  className?: string;
}) {
  const shouldReduce = useReducedMotion();
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DURATION.standard }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          {/* Panel */}
          <motion.div
            key="panel"
            initial={shouldReduce ? { opacity: 0 } : slideRight.hidden}
            animate={shouldReduce ? { opacity: 1 } : slideRight.visible}
            exit={shouldReduce ? { opacity: 0 } : slideRight.exit}
            className={`fixed right-0 top-0 z-50 h-full ${className}`}
          >
            {children}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

/**
 * AnimatedModal — centered overlay with scale-in.
 */
export function AnimatedModal({
  isOpen,
  children,
  onClose,
}: {
  isOpen: boolean;
  children: ReactNode;
  onClose?: () => void;
}) {
  const shouldReduce = useReducedMotion();
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DURATION.standard }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            key="modal-panel"
            initial={shouldReduce ? { opacity: 0 } : scaleIn.hidden}
            animate={shouldReduce ? { opacity: 1 } : scaleIn.visible}
            exit={shouldReduce ? { opacity: 0 } : scaleIn.exit}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="pointer-events-auto">{children}</div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

/**
 * TabContent — cross-fades between tab panels.
 */
export function TabContent({ id, children, className = "" }: { id: string; children: ReactNode; className?: string }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={id}
        initial={{ opacity: 0, y: DISTANCE.micro }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: DURATION.standard, ease: EASE.decelerate }}
        className={className}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

// ─────────────────────────────────────────────
// L3 — SYSTEM MOTION
// ─────────────────────────────────────────────

/**
 * PageTransition — wraps a page's top-level container.
 * Use in every dashboard page as the outermost div.
 */
export function PageTransition({ children, className = "" }: { children: ReactNode; className?: string }) {
  const shouldReduce = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0, y: shouldReduce ? 0 : DISTANCE.small }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: DURATION.emphasis, ease: EASE.decelerate }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * ActivityItem — enters the top of a live activity feed.
 * Animate once on mount; no looping.
 */
export function ActivityItem({ children, className = "" }: { children: ReactNode; className?: string }) {
  const shouldReduce = useReducedMotion();
  return (
    <motion.div
      initial={shouldReduce ? { opacity: 0 } : activityEnter.hidden}
      animate={shouldReduce ? { opacity: 1 } : activityEnter.visible}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * CountUp — smooth number transition between two values.
 * Use for KPI cards. Does NOT count from zero every render.
 */
export function CountUp({ value, className = "" }: { value: string; className?: string }) {
  return (
    <AnimatePresence mode="wait">
      <motion.span
        key={value}
        initial={{ opacity: 0, y: -DISTANCE.micro }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: DISTANCE.micro }}
        transition={{ duration: DURATION.fast, ease: EASE.snappy }}
        className={className}
      >
        {value}
      </motion.span>
    </AnimatePresence>
  );
}

/**
 * StatusPill — semantic color + opacity morph when status changes.
 */
export function StatusPill({ status, className = "" }: { status: string; className?: string }) {
  return (
    <AnimatePresence mode="wait">
      <motion.span
        key={status}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: DURATION.standard, ease: EASE.snappy }}
        className={className}
      >
        {status}
      </motion.span>
    </AnimatePresence>
  );
}

/**
 * ProgressBar — animates width from 0 to target percent on mount.
 * Used in campaign member rows.
 */
export function ProgressBar({
  percent,
  colorClass = "bg-[#ff6b00]",
  delay = 0,
}: {
  percent: number;
  colorClass?: string;
  delay?: number;
}) {
  const shouldReduce = useReducedMotion();
  return (
    <div className="h-1.5 w-full bg-[#0c0d0e] rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${Math.min(100, percent)}%` }}
        transition={shouldReduce
          ? { duration: 0 }
          : { duration: DURATION.complex, delay, ease: EASE.decelerate }
        }
        className={`h-full rounded-full ${colorClass}`}
      />
    </div>
  );
}
