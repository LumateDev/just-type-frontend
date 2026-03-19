import type { Theme } from './types';
import classicDark from './classic-dark';
import classicLight from './classic-light';
import vscode from './vscode';

/**
 * Реестр всех тем.
 *
 * Чтобы добавить новую тему:
 *   1. Создай файл src/themes/my-theme.ts (скопируй любой существующий)
 *   2. Заполни все поля интерфейса Theme
 *   3. Импортируй здесь и добавь в массив themes
 */
export const themes: Theme[] = [classicDark, classicLight, vscode];

export const DEFAULT_THEME_ID = 'classic-dark';

export function getThemeById(id: string): Theme | undefined {
  return themes.find((t) => t.id === id);
}

export type { Theme } from './types';
