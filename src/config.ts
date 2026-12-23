/**
 * Single source of truth for site-level content.
 *
 * The canonical URL lives in astro.config.mjs as `site`.
 * The early access address is provisional: no intake service has been
 * connected yet. See README.md before publishing.
 */
export const SITE = {
  name: 'Aometry',
  title: 'Aometry | An operating system for autonomous businesses',
  description:
    'Aometry is an operating system for autonomous businesses: persistent objectives, coordinated AI agents and independent verification. In development at Axion Ventures.',
  shortDescription: 'An operating system for autonomous businesses.',
  parent: 'Axion Ventures',
  earlyAccessEmail: 'early-access@aometry.com',
} as const;
