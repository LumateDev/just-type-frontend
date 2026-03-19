/**
 * Интерфейс темы.
 *
 * Чтобы создать новую тему:
 *   1. Создай файл src/themes/my-theme.ts
 *   2. Экспортируй объект, реализующий этот интерфейс
 *   3. Зарегистрируй в src/themes/index.ts
 */
export interface Theme {
  /** Уникальный id */
  id: string;

  /** Название темы */
  name: string;

  /** Короткое описание */
  description?: string;

  /** Цвета для карточки превью */
  preview: [string, string, string, string];

  /** Полный набор CSS-переменных темы */
  cssVars: {
    background: string;
    foreground: string;
    card: string;
    cardForeground: string;
    popover: string;
    popoverForeground: string;
    primary: string;
    primaryForeground: string;
    secondary: string;
    secondaryForeground: string;
    muted: string;
    mutedForeground: string;
    accent: string;
    accentForeground: string;
    destructive: string;
    border: string;
    input: string;
    ring: string;

    chart1: string;
    chart2: string;
    chart3: string;
    chart4: string;
    chart5: string;

    sidebar: string;
    sidebarForeground: string;
    sidebarPrimary: string;
    sidebarPrimaryForeground: string;
    sidebarAccent: string;
    sidebarAccentForeground: string;
    sidebarBorder: string;
    sidebarRing: string;

    cursor: string;
    typedCorrect: string;
    typedError: string;
    textUpcoming: string;
  };

  /** Радиус скругления */
  radius?: string;
}
