import { loadFont as loadInter } from '@remotion/google-fonts/Inter';
import { loadFont as loadSpaceGrotesk } from '@remotion/google-fonts/SpaceGrotesk';

export const { fontFamily: DISPLAY_FONT } = loadSpaceGrotesk('normal', {
  weights: ['600', '700'],
  subsets: ['latin'],
});

export const { fontFamily: BODY_FONT } = loadInter('normal', {
  weights: ['500', '600', '700', '800'],
  subsets: ['latin'],
});

/**
 * Single source of truth for palette and surface tokens,
 * mirrored from `references/style-guide.md`.
 */
export const STYLE_TOKENS = {
  bg: '#070B14',
  surface: 'rgba(12, 16, 26, 0.86)',
  surfaceStrong: 'rgba(12, 16, 26, 0.92)',
  border: 'rgba(255, 255, 255, 0.14)',
  primary: '#38BDF8',
  secondary: '#FACC15',
  neutral: '#94A3B8',
  emerald: '#34D399',
  textPrimary: '#F8FAFC',
  textMuted: '#CBD5E1',
} as const;

export type AccentTint = 'sky' | 'amber' | 'slate' | 'emerald';
