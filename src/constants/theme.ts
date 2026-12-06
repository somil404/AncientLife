import { Platform } from 'react-native';

export const COLORS = {
  // Clean Light Warm Surfaces (simple & readable)
  bg: '#FAF7F0',
  surface: '#FFFFFF',
  surfaceMuted: '#F1EBDD',
  divider: '#E5DCC9',

  // Header & Dock
  headerBg: '#8B2327',
  headerText: '#FFFFFF',
  headerGold: '#F3D27A',
  dockBg: '#1F3A52',
  dockText: '#E9EEF2',
  dockActive: '#F3D27A',

  // Text
  ink: '#1E1A16',
  inkSecondary: '#574E45',
  inkMuted: '#8B8177',
  inkLight: '#FFFFFF',

  // Primary Action & Stat Colors
  jade: '#2E8B47',
  jadeDark: '#206834',
  jadeSoft: '#E4F3E8',
  burgundy: '#8B2327',
  burgundySoft: '#F9E6E7',
  gold: '#C48F28',
  goldSoft: '#FCF4DF',
  blue: '#2B6CB0',
  amber: '#D9822B',
  danger: '#C53030',

  // Compatibility aliases
  parchment: '#FAF7F0',
  parchmentLight: '#FFFFFF',
  parchmentDark: '#F1EBDD',
  parchmentDeep: '#E5DCC9',
  bronze: '#D6C7AA',
  bronzeLight: '#E5DCC9',
  borderDark: '#473222',
  goldBright: '#E5B44B',
  jadeDarkCompat: '#206834',
  success: '#2E8B47',
  warning: '#D9822B',
  info: '#2B6CB0',
} as const;

export const FONTS = {
  serif: Platform.select({
    ios: 'Georgia',
    android: 'serif',
    default: 'serif',
  }),
  sans: Platform.select({
    ios: 'System',
    android: 'sans-serif',
    default: 'sans-serif',
  }),
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
} as const;

export const RADII = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  pill: 999,
} as const;

export const SHADOWS = {
  card: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 1,
  },
  elevated: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.14,
    shadowRadius: 6,
    elevation: 4,
  },
} as const;
