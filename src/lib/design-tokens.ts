/**
 * CERVISION DESIGN ENGINEERING SYSTEM
 * Central Design Tokens — Single Source of Truth
 */

export const designTokens = {
  typography: {
    fontFamily: 'Poppins, var(--font-poppins), system-ui, sans-serif',
    weights: {
      regular: 400,
      medium: 500,
      semiBold: 600,
      bold: 700,
    },
    scale: {
      display: { fontSize: '3.5rem', lineHeight: '1.1', fontWeight: 700, letterSpacing: '-0.03em' },
      h1: { fontSize: '2.25rem', lineHeight: '1.2', fontWeight: 700, letterSpacing: '-0.025em' },
      h2: { fontSize: '1.75rem', lineHeight: '1.25', fontWeight: 600, letterSpacing: '-0.02em' },
      h3: { fontSize: '1.25rem', lineHeight: '1.3', fontWeight: 600, letterSpacing: '-0.015em' },
      h4: { fontSize: '1rem', lineHeight: '1.4', fontWeight: 600, letterSpacing: '-0.01em' },
      bodyLg: { fontSize: '1.125rem', lineHeight: '1.6', fontWeight: 400 },
      body: { fontSize: '0.875rem', lineHeight: '1.5', fontWeight: 400 },
      bodySm: { fontSize: '0.75rem', lineHeight: '1.5', fontWeight: 400 },
      mono: { fontSize: '0.75rem', lineHeight: '1.4', fontFamily: 'monospace' },
      caption: { fontSize: '0.6875rem', lineHeight: '1.4', fontWeight: 500, letterSpacing: '0.04em' },
    },
  },

  colors: {
    brand: {
      primary: '#ff6b00',      // Action Color (Focus / Active / Primary CTA)
      hover: '#ea580c',        // Active Hover
      subtle: 'rgba(255, 107, 0, 0.1)',
      border: 'rgba(255, 107, 0, 0.3)',
    },
    surfaces: {
      background: '#0c0d0e',   // Canvas / App Background
      surface: '#141517',      // Primary Component / Sidebar Surface
      elevated: '#1a1b1e',     // Card / Elevated Container Surface
      hover: '#222428',        // Interactive Hover State
      active: '#2c2e33',       // Selected / Active State
    },
    borders: {
      subdued: '#27292d',      // Standard Divider / Border
      strong: '#3b3e45',       // Highlighted / Focus Border
      focus: '#ff6b00',        // Interactive Ring Focus
    },
    text: {
      primary: '#f4f4f6',      // 100% High Contrast
      secondary: '#a1a1aa',    // 70% Body / Supporting
      muted: '#71717a',        // 45% Metadata / Captions
      inverse: '#000000',      // For dark text on bright brand buttons
    },
    semantic: {
      success: {
        text: '#10b981',
        bg: 'rgba(16, 185, 129, 0.1)',
        border: 'rgba(16, 185, 129, 0.2)',
      },
      warning: {
        text: '#f59e0b',
        bg: 'rgba(245, 158, 11, 0.1)',
        border: 'rgba(245, 158, 11, 0.2)',
      },
      error: {
        text: '#ef4444',
        bg: 'rgba(239, 68, 68, 0.1)',
        border: 'rgba(239, 68, 68, 0.2)',
      },
      info: {
        text: '#3b82f6',
        bg: 'rgba(59, 130, 246, 0.1)',
        border: 'rgba(59, 130, 246, 0.2)',
      },
    },
  },

  spacing: {
    1: '4px',
    2: '8px',
    3: '12px',
    4: '16px',
    5: '20px',
    6: '24px',
    8: '32px',
    10: '40px',
    12: '48px',
    16: '64px',
    20: '80px',
  },

  radii: {
    sm: '6px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    pill: '9999px',
  },

  transitions: {
    fast: '150ms cubic-bezier(0.4, 0, 0.2, 1)',
    normal: '200ms cubic-bezier(0.4, 0, 0.2, 1)',
    slow: '300ms cubic-bezier(0.4, 0, 0.2, 1)',
  },

  elevation: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.4)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.5), 0 2px 4px -1px rgba(0, 0, 0, 0.3)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.6), 0 4px 6px -2px rgba(0, 0, 0, 0.4)',
    modal: '0 25px 50px -12px rgba(0, 0, 0, 0.8)',
  },

  interactiveTargetMin: '44px',
} as const;
