// Static theme configuration - no hooks to avoid circular dependencies

// Two-color theme: Charcoal (#233d4d) and Pumpkin (#fe7f2d)
export const colors = {
  // Primary theme colors
  charcoal: '#233d4d',
  pumpkin: '#fe7f2d',
  
  // Main color assignments
  primary: '#fe7f2d', // Pumpkin
  primaryDark: '#e56b1a', // Darker pumpkin
  primaryLight: '#ff9a5a', // Lighter pumpkin
  
  // Background colors
  background: '#233d4d', // Charcoal
  cardBackground: '#2a4a5c', // Slightly lighter charcoal
  
  // Text colors
  text: '#fe7f2d', // Alias for textPrimary - Pumpkin
  textPrimary: '#fe7f2d', // Pumpkin
  textSecondary: '#ff9a5a', // Lighter pumpkin for secondary text
  textInverse: '#233d4d', // Charcoal text on pumpkin backgrounds
  
  // Interactive elements
  buttonPrimary: '#fe7f2d', // Pumpkin background
  buttonPrimaryText: '#233d4d', // Charcoal text
  buttonSecondary: '#233d4d', // Charcoal background
  buttonSecondaryText: '#fe7f2d', // Pumpkin text
  
  // System colors (using pumpkin variations)
  success: '#ff9a5a',
  warning: '#fe7f2d',
  error: '#e56b1a',
  info: '#ff9a5a',
  
  // Utility colors
  border: 'rgba(254, 127, 45, 0.3)', // Pumpkin with opacity
  overlay: 'rgba(35, 61, 77, 0.8)', // Charcoal overlay
  shadow: 'rgba(35, 61, 77, 0.3)', // Charcoal shadow
  
  // Legacy support
  white: '#fe7f2d', // Map to pumpkin
  black: '#233d4d', // Map to charcoal
};

export const typography = {
  // Headings
  h1: {
    fontSize: 28,
    fontWeight: 'bold',
    lineHeight: 34,
  },
  h2: {
    fontSize: 22,
    fontWeight: 'bold',
    lineHeight: 28,
  },
  h3: {
    fontSize: 18,
    fontWeight: '600',
    lineHeight: 24,
  },
  
  // Body Text
  bodyLarge: {
    fontSize: 16,
    fontWeight: 'normal',
    lineHeight: 22,
  },
  body: {
    fontSize: 14,
    fontWeight: 'normal',
    lineHeight: 20,
  },
  bodySmall: {
    fontSize: 12,
    fontWeight: 'normal',
    lineHeight: 16,
  },
  
  // Additional typography variants
  caption: {
    fontSize: 10,
    fontWeight: 'normal',
    lineHeight: 14,
  },
  
  // Interactive
  button: {
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 22,
  },
  link: {
    fontSize: 14,
    fontWeight: 'normal',
    lineHeight: 20,
  },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const borderRadius = {
  small: 4,
  medium: 8,
  large: 12,
  xlarge: 16,
  round: 50,
};

export const shadows = {
  small: {
    shadowColor: colors.shadow,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  medium: {
    shadowColor: colors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 4,
  },
  large: {
    shadowColor: colors.shadow,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
};

export const layout = {
  // Screen padding
  screenPadding: spacing.md,
  
  // Component heights
  buttonHeight: 48,
  inputHeight: 48,
  headerHeight: 56,
  tabBarHeight: 80,
  
  // Component spacing
  componentSpacing: spacing.md,
  sectionSpacing: spacing.lg,
};

// Component-specific styles with two-color theme
export const components = {
  button: {
    primary: {
      backgroundColor: colors.buttonPrimary, // Pumpkin
      borderRadius: borderRadius.medium,
      height: layout.buttonHeight,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: spacing.lg,
      shadowColor: colors.shadow,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 8,
    },
    secondary: {
      backgroundColor: colors.buttonSecondary, // Charcoal
      borderColor: colors.border,
      borderWidth: 1,
      borderRadius: borderRadius.medium,
      height: layout.buttonHeight,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: spacing.lg,
    },
    text: {
      backgroundColor: 'transparent',
      borderRadius: borderRadius.medium,
      height: layout.buttonHeight,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: spacing.lg,
    },
  },
  
  input: {
    default: {
      height: layout.inputHeight,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: borderRadius.medium,
      paddingHorizontal: spacing.md,
      fontSize: typography.body.fontSize,
      color: colors.textPrimary,
      backgroundColor: colors.cardBackground,
    },
    focused: {
      borderColor: colors.primary,
      borderWidth: 2,
    },
    error: {
      borderColor: colors.error,
      borderWidth: 2,
    },
  },
  
  card: {
    default: {
      backgroundColor: colors.cardBackground,
      borderRadius: borderRadius.large,
      padding: spacing.md,
      borderWidth: 1,
      borderColor: colors.border,
      ...shadows.small,
    },
    elevated: {
      backgroundColor: colors.cardBackground,
      borderRadius: borderRadius.large,
      padding: spacing.md,
      borderWidth: 1,
      borderColor: colors.border,
      ...shadows.medium,
    },
  },
};

export default {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,
  layout,
  components,
};