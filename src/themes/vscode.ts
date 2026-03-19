import type { Theme } from './types';

const vscode: Theme = {
  id: 'vscode',
  name: 'VS Code Dark',
  description: 'Классика — VS Code Dark+',
  preview: ['#1e1e1e', '#252526', '#007acc', '#d4d4d4'],

  cssVars: {
    background: 'oklch(0.17 0 0)',
    foreground: 'oklch(0.87 0 0)',
    card: 'oklch(0.22 0 0)',
    cardForeground: 'oklch(0.87 0 0)',
    popover: 'oklch(0.22 0 0)',
    popoverForeground: 'oklch(0.87 0 0)',
    primary: 'oklch(0.55 0.15 240)',
    primaryForeground: 'oklch(0.98 0 0)',
    secondary: 'oklch(0.20 0 0)',
    secondaryForeground: 'oklch(0.87 0 0)',
    muted: 'oklch(0.20 0 0)',
    mutedForeground: 'oklch(0.65 0 0)',
    accent: 'oklch(0.28 0 0)',
    accentForeground: 'oklch(0.87 0 0)',
    destructive: 'oklch(0.55 0.22 25)',
    border: 'oklch(0.28 0 0)',
    input: 'oklch(0.28 0 0)',
    ring: 'oklch(0.55 0.15 240)',

    chart1: 'oklch(0.55 0.15 240)',
    chart2: 'oklch(0.6 0.12 140)',
    chart3: 'oklch(0.62 0.12 200)',
    chart4: 'oklch(0.7 0.16 85)',
    chart5: 'oklch(0.55 0.22 25)',

    sidebar: 'oklch(0.19 0 0)',
    sidebarForeground: 'oklch(0.87 0 0)',
    sidebarPrimary: 'oklch(0.55 0.15 240)',
    sidebarPrimaryForeground: 'oklch(0.98 0 0)',
    sidebarAccent: 'oklch(0.25 0 0)',
    sidebarAccentForeground: 'oklch(0.87 0 0)',
    sidebarBorder: 'oklch(0.28 0 0)',
    sidebarRing: 'oklch(0.55 0.15 240)',

    cursor: 'oklch(0.55 0.15 240)',
    typedCorrect: 'oklch(0.6 0.12 140)',
    typedError: 'oklch(0.55 0.22 25)',
    textUpcoming: 'oklch(0.42 0 0)',
  },

  radius: '0.375rem',
};

export default vscode;
