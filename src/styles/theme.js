// Static theme configuration - no hooks to avoid circular dependencies

// Default light theme colors for components that can't use hooks
export const colors = {
  primary: '#007AFF',
  primaryDark: '#0056CC',
  primaryLight: '#4DA3FF',
  success: '#34C759',
  warning: '#FF9500',
  error: '#FF3B30',
  info: '#5AC8FA',
  text: '#1C1C1E', // Alias for textPrimary
  textPrimary: '#1C1C1E',
  textSecondary: '#8E8E93',
  background: '#F2F2F7',
  cardBackground: '#FFFFFF',
  border: '#E5E5EA',
  overlay: 'rgba(0, 0, 0, 0.5)',
  shadow: 'rgba(0, 0, 0, 0.1)',
  white: '#FFFFFF',
  black: '#000000',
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

// Component-specific styles
export const components = {
  button: {
    primary: {
      backgroundColor: colors.white,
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
      backgroundColor: 'rgba(255, 255, 255, 0.08)',
      borderColor: 'rgba(138, 43, 226, 0.5)',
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
    },
    error: {
      borderColor: colors.error,
    },
  },
  
  card: {
    default: {
      backgroundColor: colors.cardBackground,
      borderRadius: borderRadius.large,
      padding: spacing.md,
      ...shadows.small,
    },
    elevated: {
      backgroundColor: colors.cardBackground,
      borderRadius: borderRadius.large,
      padding: spacing.md,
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