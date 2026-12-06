import { Platform } from 'react-native';

export const COLORS = {
  // Parchment Surfaces
  parchment: '#F4EAD5',
  parchmentLight: '#FAF3E3',
  parchmentDark: '#E6D6B5',
  parchmentDeep: '#D9C49B',

  // Ink & Text
  ink: '#2A1D13',
  inkSecondary: '#5A412D',
  inkMuted: '#866A52',
  inkLight: '#FBF6EB',

  // Accents (Gold, Burgundy, Jade, Bronze)
  gold: '#C19234',
  goldBright: '#DBA842',
  goldSoft: '#EFE0B8',
  burgundy: '#7A2026',
  burgundyDark: '#591419',
  burgundySoft: '#F2DCDE',
  jade: '#2C5438',
  jadeDark: '#1E3C27',
  jadeSoft: '#DCE9DF',

  // Borders & Dividers
  bronze: '#B0905A',
  bronzeLight: '#D3BD92',
  borderDark: '#473222',

  // Semantic Status
  success: '#2E6B40',
  warning: '#B8741E',
  danger: '#9E2A2B',
  info: '#365B73',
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
  sm: 6,
  md: 10,
  lg: 14,
  pill: 999,
} as const;

export const SHADOWS = {
  card: {
    shadowColor: '#2A1D13',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  elevated: {
    shadowColor: '#2A1D13',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.16,
    shadowRadius: 8,
    elevation: 4,
  },
} as const;
