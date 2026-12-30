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
 * Default dark editorial tokens mirrored from `references/style-guide.md`.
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

/**
 * Luminous-Editorial theme tokens: bright, warm, colorful, and low-glare.
 * Mirrored from `references/style-guide.md`.
 */
export const LUMINOUS_TOKENS = {
  bgStart: '#F4F2EC',
  bgEnd: '#EAE6DC',
  surface: 'rgba(255, 255, 255, 0.90)',
  surfaceTint: 'rgba(248, 246, 241, 0.92)',
  slateCard: '#1E2430',
  slateCardMuted: '#2B3342',
  border: 'rgba(30, 36, 48, 0.10)',
  borderStrong: 'rgba(30, 36, 48, 0.16)',
  shadow: '0 18px 44px rgba(30, 36, 48, 0.08)',
  shadowSoft: '0 10px 26px rgba(30, 36, 48, 0.06)',
  teal: '#1F8A8C',
  tealSoft: 'rgba(31, 138, 140, 0.12)',
  indigo: '#4F5D9E',
  indigoSoft: 'rgba(79, 93, 158, 0.12)',
  coral: '#D96B52',
  coralSoft: 'rgba(217, 107, 82, 0.13)',
  amber: '#C88A2E',
  amberSoft: 'rgba(200, 138, 46, 0.14)',
  sage: '#4A8B6F',
  sageSoft: 'rgba(74, 139, 111, 0.13)',
  textPrimary: '#1E2430',
  textMuted: '#525C6E',
  textSubtle: '#6B7487',
  textOnDark: '#F6F5F1',
  textOnDarkMuted: '#C7CDD8',
} as const;

export type AccentTint = 'sky' | 'amber' | 'slate' | 'emerald';
export type LuminousTint = 'teal' | 'indigo' | 'coral' | 'amber' | 'sage';
