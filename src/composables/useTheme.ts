import { watch } from 'vue';
import { storeToRefs } from 'pinia';
import { useThemeStore } from '@/stores/theme';
import { getThemeById, DEFAULT_THEME_ID, type Theme } from '@/themes';

const VAR_MAP = {
  background: '--background',
  foreground: '--foreground',
  card: '--card',
  cardForeground: '--card-foreground',
  popover: '--popover',
  popoverForeground: '--popover-foreground',
  primary: '--primary',
  primaryForeground: '--primary-foreground',
  secondary: '--secondary',
  secondaryForeground: '--secondary-foreground',
  muted: '--muted',
  mutedForeground: '--muted-foreground',
  accent: '--accent',
  accentForeground: '--accent-foreground',
  destructive: '--destructive',
  border: '--border',
  input: '--input',
  ring: '--ring',

  chart1: '--chart-1',
  chart2: '--chart-2',
  chart3: '--chart-3',
  chart4: '--chart-4',
  chart5: '--chart-5',

  sidebar: '--sidebar',
  sidebarForeground: '--sidebar-foreground',
  sidebarPrimary: '--sidebar-primary',
  sidebarPrimaryForeground: '--sidebar-primary-foreground',
  sidebarAccent: '--sidebar-accent',
  sidebarAccentForeground: '--sidebar-accent-foreground',
  sidebarBorder: '--sidebar-border',
  sidebarRing: '--sidebar-ring',

  cursor: '--cursor',
  typedCorrect: '--typed-correct',
  typedError: '--typed-error',
  textUpcoming: '--text-upcoming',
} satisfies Record<keyof Theme['cssVars'], string>;

function applyTheme(theme: Theme) {
  const root = document.documentElement;

  for (const [key, cssVar] of Object.entries(VAR_MAP)) {
    const value = theme.cssVars[key as keyof Theme['cssVars']];
    root.style.setProperty(cssVar, value);
  }

  root.style.setProperty('--radius', theme.radius ?? '0.625rem');
  root.setAttribute('data-theme', theme.id);
}

export function useTheme() {
  const store = useThemeStore();
  const { currentThemeId } = storeToRefs(store);

  const root = document.documentElement;
  root.classList.add('no-transitions');

  const initial = getThemeById(currentThemeId.value) || getThemeById(DEFAULT_THEME_ID)!;
  applyTheme(initial);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      root.classList.remove('no-transitions');
    });
  });

  watch(currentThemeId, (newId) => {
    const theme = getThemeById(newId);
    if (theme) applyTheme(theme);
  });

  return {
    currentThemeId,
    setTheme: store.setTheme,
  };
}
