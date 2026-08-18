"use client";

/**
 * AmbientBackground — extremely subtle environmental depth for the admin canvas.
 *
 * Rules:
 * - Barely perceptible; never competes with content
 * - Disabled entirely under prefers-reduced-motion
 * - No particles, no moving stars, no neon
 * - Uses only CSS + a single very slow SVG filter animation
 */

import { useReducedMotion } from "framer-motion";

export function AmbientBackground() {
  const shouldReduce = useReducedMotion();
  if (shouldReduce) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{ willChange: "transform" }}
    >
      {/* Very faint radial glow anchored top-center — changes appearance subtly */}
      <div
        className="absolute -top-64 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full opacity-[0.035]"
        style={{
          background:
            "radial-gradient(ellipse at center, #ff6b00 0%, transparent 70%)",
          filter: "blur(80px)",
          animation: "ambientPulse 18s ease-in-out infinite alternate",
        }}
      />
      {/* Fine dot grid pattern — very low opacity */}
      <svg
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0.028 }}
      >
        <defs>
          <pattern id="cv-dot-grid" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="#a1a1aa" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#cv-dot-grid)" />
      </svg>
    </div>
  );
}

// CSS keyframes injected once via a style tag in the layout.
// Only two keyframes — no JS loop. GPU-friendly opacity + transform.
export const ambientBackgroundStyles = `
@keyframes ambientPulse {
  from { opacity: 0.025; transform: translateX(-50%) scaleX(1); }
  to   { opacity: 0.055; transform: translateX(-50%) scaleX(1.15); }
}
@media (prefers-reduced-motion: reduce) {
  [data-ambient] { display: none !important; }
}
`;
