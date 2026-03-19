import type { Theme } from './types';

const classicLight: Theme = {
  id: 'classic-light',
  name: 'Classic Light',
  description: 'Чистая светлая тема для дневной работы',
  preview: ['#eff1f5', '#ccd0da', '#7287fd', '#4c4f69'],

  cssVars: {
    background: 'oklch(0.96 0.005 250)',
    foreground: 'oklch(0.37 0.015 280)',
    card: 'oklch(0.93 0.005 250)',
    cardForeground: 'oklch(0.37 0.015 280)',
    popover: 'oklch(0.93 0.005 250)',
    popoverForeground: 'oklch(0.37 0.015 280)',
    primary: 'oklch(0.55 0.18 275)',
    primaryForeground: 'oklch(0.98 0.003 250)',
    secondary: 'oklch(0.85 0.008 250)',
    secondaryForeground: 'oklch(0.37 0.015 280)',
    muted: 'oklch(0.85 0.008 250)',
    mutedForeground: 'oklch(0.65 0.01 270)',
    accent: 'oklch(0.88 0.007 250)',
    accentForeground: 'oklch(0.37 0.015 280)',
    destructive: 'oklch(0.55 0.25 25)',
    border: 'oklch(0.80 0.008 250)',
    input: 'oklch(0.80 0.008 250)',
    ring: 'oklch(0.55 0.18 275)',

    chart1: 'oklch(0.55 0.18 275)',
    chart2: 'oklch(0.55 0.2 145)',
    chart3: 'oklch(0.62 0.16 220)',
    chart4: 'oklch(0.72 0.16 85)',
    chart5: 'oklch(0.62 0.2 25)',

    sidebar: 'oklch(0.94 0.004 250)',
    sidebarForeground: 'oklch(0.37 0.015 280)',
    sidebarPrimary: 'oklch(0.55 0.18 275)',
    sidebarPrimaryForeground: 'oklch(0.98 0.003 250)',
    sidebarAccent: 'oklch(0.88 0.007 250)',
    sidebarAccentForeground: 'oklch(0.37 0.015 280)',
    sidebarBorder: 'oklch(0.80 0.008 250)',
    sidebarRing: 'oklch(0.55 0.18 275)',

    cursor: 'oklch(0.55 0.18 275)',
    typedCorrect: 'oklch(0.55 0.2 145)',
    typedError: 'oklch(0.55 0.25 25)',
    textUpcoming: 'oklch(0.65 0.01 270)',
  },

  radius: '0.625rem',
};

export default classicLight;
