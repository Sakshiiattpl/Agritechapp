/**
 * ==========================================================
 * ATTPL AGRITECH
 * Enterprise Design System
 * Spacing
 * ==========================================================
 */

export const Spacing = {
  // Base
  none: 0,

  // Extra Small
  xxs: 2,
  xs: 4,
  sm: 8,

  // Small
  md: 12,
  lg: 16,

  // Medium
  xl: 20,
  xxl: 24,

  // Large
  xxxl: 32,

  // Section
  section: 40,

  // Screen
  screen: 48,

  // Hero
  hero: 56,

  // Banner
  banner: 64,

  // Extra Large
  giant: 72,

  // Maximum
  massive: 80,
} as const;

export type SpacingKey = keyof typeof Spacing;

export default Spacing;