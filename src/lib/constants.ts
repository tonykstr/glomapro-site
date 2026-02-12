/* ─── Breakpoints ─── */
export const BREAKPOINTS = {
  xs: 375,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;

/* ─── Container ─── */
export const CONTAINER_MAX_WIDTH = 1280;

/* ─── Grid ─── */
export const GRID_COLS = {
  mobile: 4,
  tablet: 6,
  desktop: 12,
} as const;

/* ─── Section Padding (px) ─── */
export const SECTION_PADDING = {
  desktop: 120,
  tablet: 80,
  mobile: 64,
} as const;

/* ─── Motion Timing ─── */
export const TIMING = {
  fast: 0.15,
  normal: 0.3,
  slow: 0.6,
  verySlow: 1.2,
  loopCycle: 6, // Revenue loop cycle seconds
} as const;

/* ─── Navigation ─── */
export const NAV_HEIGHT = 80;
export const NAV_HEIGHT_SCROLLED = 64;

/* ─── Revenue Loop ─── */
export const LOOP_CYCLE_DURATION = 6; // seconds per full cycle
export const DROPLET_COUNT = 4;

/* ─── Z-Index Scale ─── */
export const Z_INDEX = {
  base: 0,
  elevated: 10,
  dropdown: 20,
  sticky: 30,
  overlay: 40,
  modal: 50,
  toast: 60,
  cursor: 70,
} as const;

/* ─── Routes ─── */
export const ROUTES = {
  home: '/',
  services: '/servicii',
  mediaBuying: '/servicii/media-buying',
  videoProduction: '/servicii/video-production',
  funnelCreation: '/servicii/funnel-creation',
  vault: '/vault',
  about: '/despre',
  apply: '/aplica',
  contact: '/contact',
  legal: '/legal',
} as const;
