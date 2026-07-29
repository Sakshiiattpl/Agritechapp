// Shared design tokens — import this everywhere instead of hardcoding
// hex colors / spacing numbers directly in each component.

export const COLORS = {
  primary: "#1B5E20",
  primaryLight: "#2E7D32",
  primaryTint: "#E8F5E9",

  accentBlue: "#1565C0",
  accentBlueTint: "#E3F2FD",
  weatherBlue: "#4FC3F7",

  accentOrange: "#EF6C00",
  accentOrangeTint: "#FFF3E0",

  accentPurple: "#7E57C2",
  accentPurpleTint: "#F3E5F5",

  danger: "#E53935",

  textPrimary: "#1A1A1A",
  textSecondary: "#757575",
  textMuted: "#9E9E9E",

  background: "#F7F8FA",
  surface: "#FFFFFF",
  border: "#EEEEEE",
  chipBg: "#F1F3F4",
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
};

export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  pill: 999,
};

export const FONT_SIZE = {
  xs: 11,
  sm: 12,
  base: 13,
  md: 14,
  lg: 15,
  xl: 16,
  xxl: 18,
  display: 20,
  hero: 34,
};

export const FONT_WEIGHT = {
  regular: "400" as const,
  medium: "600" as const,
  bold: "700" as const,
};

export const SHADOW = {
  card: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
};