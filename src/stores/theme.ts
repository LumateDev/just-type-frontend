import { defineStore } from 'pinia';
import { ref } from 'vue';
import { DEFAULT_THEME_ID } from '@/themes';

const STORAGE_KEY = 'just-type-theme';

export const useThemeStore = defineStore('theme', () => {
  const currentThemeId = ref<string>(localStorage.getItem(STORAGE_KEY) || DEFAULT_THEME_ID);

  function setTheme(id: string) {
    currentThemeId.value = id;
    localStorage.setItem(STORAGE_KEY, id);
  }

  return {
    currentThemeId,
    setTheme,
  };
});
