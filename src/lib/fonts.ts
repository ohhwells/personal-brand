import { Fraunces, Mulish } from 'next/font/google';

/**
 * Display / heading face — Fraunces, a warm, soft-edged editorial serif that gives the
 * calm, grounded, "earthy" feel. Body face — Mulish, a clean humanist sans that stays
 * quiet and readable underneath.
 *
 * Exposed as CSS variables (--font-heading / --font-body); the brand layer points its
 * font tokens at these, so swapping the typeface is a one-line change in brand.ts.
 */
const heading = Fraunces({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-heading',
  display: 'swap',
});

const body = Mulish({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

export const fontClasses = `${heading.variable} ${body.variable}`;
