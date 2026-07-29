export const Typography = {
  fontFamily: {
    regular: "System",
    medium: "System",
    semiBold: "System",
    bold: "System",
  },

  fontSize: {
    xs: 10,
    sm: 12,
    md: 14,
    lg: 16,
    xl: 18,
    xxl: 20,
    h4: 24,
    h3: 28,
    h2: 32,
    h1: 40,
    display: 48,
  },

  lineHeight: {
    xs: 14,
    sm: 18,
    md: 20,
    lg: 24,
    xl: 28,
    xxl: 30,
    h4: 32,
    h3: 36,
    h2: 40,
    h1: 48,
    display: 56,
  },

  fontWeight: {
    regular: "400",
    medium: "500",
    semiBold: "600",
    bold: "700",
    extraBold: "800",
  } as const,
};

export default Typography;