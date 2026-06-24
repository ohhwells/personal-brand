import type { Brand } from '@/types/content';

/**
 * Brand layer — Mel Robbins–inspired earthy skin.
 * Calm, warm, and grounded: a cream canvas, warm espresso ink, oatmeal surfaces,
 * deep-espresso feature sections, and a single muted terracotta accent used sparingly.
 * No gradients. Re-skin the whole site from this one file.
 */
export const brand: Brand = {
  colors: {
    primary: '#2B2722', // warm espresso — dark sections, buttons
    secondary: '#EAE3D6', // warm sand
    accent: '#B0623F', // muted terracotta — used sparingly
    accentWarm: '#7C8567', // muted sage — optional secondary earth accent
    background: '#F5F0E8', // warm cream canvas
    surface: '#ECE5D8', // warm oatmeal surface
    text: '#2B2722', // warm espresso ink
    textMuted: '#7C746A', // warm taupe
    border: '#E2D9CA', // warm hairline border
    onPrimary: '#F5F0E8', // cream on espresso
    primarySurface: 'rgba(43, 39, 34, 0.05)',
    primaryBorder: 'rgba(245, 240, 232, 0.16)',
    onPrimaryMuted: 'rgba(245, 240, 232, 0.74)',
    onPrimaryFaint: 'rgba(245, 240, 232, 0.5)',
    navbarBackground: 'rgba(245, 240, 232, 0.82)', // light cream glass
  },
  fonts: {
    heading: 'var(--font-heading)',
    body: 'var(--font-body)',
  },
  spacing: {
    section: '8rem',
    container: '1180px',
    gap: '1.5rem',
  },
  borderRadius: {
    sm: '0.375rem',
    md: '0.625rem',
    lg: '1rem',
    full: '9999px',
  },
};
