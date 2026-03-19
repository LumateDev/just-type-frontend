import type { Theme } from './types';

const classicDark: Theme = {
  id: 'classic-dark',
  name: 'Classic Dark',
  description: 'Тёмная тема с фиолетовыми акцентами',
  preview: ['#1e1e2e', '#313244', '#cba6f7', '#cdd6f4'],

  cssVars: {
    background: 'oklch(0.17 0.017 285)',
    foreground: 'oklch(0.87 0.02 275)',
    card: 'oklch(0.22 0.015 280)',
    cardForeground: 'oklch(0.87 0.02 275)',
    popover: 'oklch(0.22 0.015 280)',
    popoverForeground: 'oklch(0.87 0.02 275)',
    primary: 'oklch(0.75 0.12 310)',
    primaryForeground: 'oklch(0.17 0.017 285)',
    secondary: 'oklch(0.28 0.015 280)',
    secondaryForeground: 'oklch(0.87 0.02 275)',
    muted: 'oklch(0.28 0.015 280)',
    mutedForeground: 'oklch(0.52 0.015 280)',
    accent: 'oklch(0.32 0.02 280)',
    accentForeground: 'oklch(0.87 0.02 275)',
    destructive: 'oklch(0.65 0.2 15)',
    border: 'oklch(0.36 0.015 280)',
    input: 'oklch(0.36 0.015 280)',
    ring: 'oklch(0.75 0.12 310)',

    chart1: 'oklch(0.75 0.12 310)',
    chart2: 'oklch(0.8 0.15 150)',
    chart3: 'oklch(0.72 0.14 220)',
    chart4: 'oklch(0.78 0.17 80)',
    chart5: 'oklch(0.7 0.18 20)',

    sidebar: 'oklch(0.20 0.015 282)',
    sidebarForeground: 'oklch(0.87 0.02 275)',
    sidebarPrimary: 'oklch(0.75 0.12 310)',
    sidebarPrimaryForeground: 'oklch(0.17 0.017 285)',
    sidebarAccent: 'oklch(0.28 0.015 280)',
    sidebarAccentForeground: 'oklch(0.87 0.02 275)',
    sidebarBorder: 'oklch(0.36 0.015 280)',
    sidebarRing: 'oklch(0.75 0.12 310)',

    cursor: 'oklch(0.75 0.12 310)',
    typedCorrect: 'oklch(0.8 0.15 150)',
    typedError: 'oklch(0.65 0.2 15)',
    textUpcoming: 'oklch(0.52 0.015 280)',
  },

  radius: '0.625rem',
};

export default classicDark;
