/**
 * KodNest Premium Build System
 * Design System Constants & Guidelines
 *
 * This file serves as a reference for the design system philosophy,
 * colors, spacing, and component guidelines.
 */

// ============================================================================
// DESIGN PHILOSOPHY
// ============================================================================
// Calm: No flashy animations, gradients, or visual noise. Every element purposeful.
// Intentional: Spacing, colors, and typography are deliberate. Nothing random.
// Coherent: One mind designed it. No visual drift. Consistency everywhere.
// Confident: Bold serif headlines, deep red accents, strong hierarchy. No doubt.

// ============================================================================
// COLOR SYSTEM
// ============================================================================
export const COLORS = {
  // Base palette
  BACKGROUND: '#F7F6F3', // Off-white
  FOREGROUND: '#111111', // Dark text
  CARD_BG: '#FFFFFF', // White

  // Primary brand - deep red
  PRIMARY: '#8B0000',
  PRIMARY_LIGHT: '#A50000',
  PRIMARY_DARK: '#700000',

  // Neutrals
  TEXT_PRIMARY: '#111111',
  TEXT_SECONDARY: '#666666',
  TEXT_TERTIARY: '#999999',

  // Functional
  SUCCESS: '#4CAF50', // Muted green
  WARNING: '#FF9800', // Muted amber
  ERROR: '#8B0000', // Deep red (same as primary)

  // Borders & backgrounds
  BORDER: '#E8E6E1',
  BORDER_LIGHT: '#F2F0ED',
  BG_SECONDARY: '#FAFAF8',
} as const

// ============================================================================
// TYPOGRAPHY
// ============================================================================
export const TYPOGRAPHY = {
  // Font families
  SERIF: 'Crimson Text, serif', // Headlines
  SANS: 'Inter, sans-serif', // Body

  // Heading sizes (in px)
  H1: { size: 56, lineHeight: 1.1, weight: 700 }, // Bold
  H2: { size: 44, lineHeight: 1.2, weight: 700 }, // Bold
  H3: { size: 28, lineHeight: 1.3, weight: 700 }, // Bold
  H4: { size: 24, lineHeight: 1.4, weight: 700 }, // Bold
  H5: { size: 20, lineHeight: 1.4, weight: 600 }, // Semi-bold
  H6: { size: 16, lineHeight: 1.5, weight: 600 }, // Semi-bold

  // Body text
  BODY_LG: { size: 18, lineHeight: 1.7, weight: 400 },
  BODY_MD: { size: 16, lineHeight: 1.7, weight: 400 },
  BODY_SM: { size: 14, lineHeight: 1.6, weight: 400 },

  // Special
  LABEL: { size: 14, lineHeight: 1.5, weight: 500 },
  CAPTION: { size: 12, lineHeight: 1.4, weight: 500 },
  MONO: { size: 14, lineHeight: 1.6, weight: 400, family: 'monospace' },
} as const

// ============================================================================
// SPACING SYSTEM
// ============================================================================
// Consistent scale: 8px, 16px, 24px, 40px, 64px
export const SPACING = {
  XS: 8, // 0.5rem
  SM: 16, // 1rem
  MD: 24, // 1.5rem
  LG: 40, // 2.5rem
  XL: 64, // 4rem
} as const

// ============================================================================
// BORDER RADIUS
// ============================================================================
export const RADIUS = {
  NONE: 0,
  SM: 4,
  MD: 6,
  LG: 8,
  FULL: 9999,
} as const

// ============================================================================
// TRANSITIONS & ANIMATIONS
// ============================================================================
export const TRANSITIONS = {
  FAST: 150, // ms
  BASE: 175, // ms (default)
  SLOW: 200, // ms
  TIMING: 'cubic-bezier(0.4, 0, 0.2, 1)', // ease-in-out
} as const

// ============================================================================
// LAYOUT GRID
// ============================================================================
export const LAYOUT = {
  // Max content width
  MAX_WIDTH: 1280, // px
  
  // Workspace split
  PRIMARY_WIDTH_PERCENT: 70,
  SECONDARY_WIDTH_PERCENT: 30,
  
  // Container padding
  PADDING_MOBILE: 16, // px
  PADDING_DESKTOP: 40, // px
  
  // Top bar height
  TOP_BAR_HEIGHT: 64, // px
  
  // Proof footer height
  FOOTER_HEIGHT: 80, // px
} as const

// ============================================================================
// COMPONENT GUIDELINES
// ============================================================================
export const COMPONENTS = {
  BUTTON: {
    PRIMARY: {
      background: COLORS.PRIMARY,
      color: '#FFFFFF',
      padding: `${SPACING.SM}px ${SPACING.LG}px`,
      borderRadius: RADIUS.MD,
      fontWeight: 500,
      transition: `all ${TRANSITIONS.BASE}ms ${TRANSITIONS.TIMING}`,
      hover: {
        background: COLORS.PRIMARY_DARK,
      },
      active: {
        transform: 'scale(0.95)',
      },
    },
    SECONDARY: {
      background: 'transparent',
      color: COLORS.PRIMARY,
      border: `2px solid ${COLORS.PRIMARY}`,
      padding: `${SPACING.SM - 2}px ${SPACING.LG - 2}px`, // Account for border
      borderRadius: RADIUS.MD,
      fontWeight: 500,
      transition: `all ${TRANSITIONS.BASE}ms ${TRANSITIONS.TIMING}`,
      hover: {
        background: COLORS.PRIMARY,
        color: '#FFFFFF',
      },
      active: {
        transform: 'scale(0.95)',
      },
    },
  },
  
  CARD: {
    background: COLORS.CARD_BG,
    border: `1px solid ${COLORS.BORDER}`,
    borderRadius: RADIUS.LG,
    padding: SPACING.LG,
    boxShadow: 'none', // No shadows—intentional minimalism
  },
  
  INPUT: {
    background: COLORS.BACKGROUND,
    color: COLORS.TEXT_PRIMARY,
    border: `1px solid ${COLORS.BORDER}`,
    borderRadius: RADIUS.MD,
    padding: `${SPACING.SM - 2}px ${SPACING.SM}px`, // 12px 16px
    transition: `all ${TRANSITIONS.BASE}ms ${TRANSITIONS.TIMING}`,
    focus: {
      outline: 'none',
      borderColor: COLORS.PRIMARY,
      boxShadow: `0 0 0 3px rgba(139, 0, 0, 0.1)`, // Subtle ring
    },
  },
} as const

// ============================================================================
// INTERACTION RULES
// ============================================================================
// 1. Transitions: 150–200ms, ease-in-out
// 2. No bounce, no parallax, no animation noise
// 3. Hover states are subtle and consistent
// 4. Focus states are clear with ring indicator
// 5. Active states use scale(0.95) for tactile feedback
// 6. All interactions feel calm and intentional

// ============================================================================
// ERROR & EMPTY STATES
// ============================================================================
// Errors: Explain what went wrong + how to fix
//         Never blame the user
// Empty states: Provide next action
//               Never feel dead or abandoned

export const STATES = {
  ERROR_BACKGROUND: 'rgba(139, 0, 0, 0.05)',
  ERROR_BORDER: COLORS.ERROR,
  ERROR_TEXT: COLORS.ERROR,
  
  SUCCESS_BACKGROUND: 'rgba(76, 175, 80, 0.05)',
  SUCCESS_BORDER: COLORS.SUCCESS,
  SUCCESS_TEXT: COLORS.SUCCESS,
  
  WARNING_BACKGROUND: 'rgba(255, 152, 0, 0.05)',
  WARNING_BORDER: COLORS.WARNING,
  WARNING_TEXT: COLORS.WARNING,
} as const

// ============================================================================
// BREAKPOINTS
// ============================================================================
export const BREAKPOINTS = {
  MOBILE: 640, // sm
  TABLET: 1024, // lg
  DESKTOP: 1280, // xl
} as const

// ============================================================================
// RESPONSIVE GUIDELINES
// ============================================================================
// Mobile-first design approach:
// 1. Start with mobile (single column)
// 2. Enhance for tablet (70/30 hidden)
// 3. Full experience on desktop (70/30 visible)
// 4. Large screens use max-width constraint
