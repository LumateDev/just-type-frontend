<template>
  <div>
    <h2 class="mb-1 text-lg font-semibold text-foreground">Theme</h2>
    <p class="mb-6 text-sm text-muted-foreground">Choose your vibe</p>

    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <button
        v-for="theme in themes"
        :key="theme.id"
        :class="['theme-card', { 'theme-card--active': currentThemeId === theme.id }]"
        @click="setTheme(theme.id)"
      >
        <div class="flex h-10 gap-1.5 overflow-hidden rounded-md">
          <div
            v-for="(color, i) in theme.preview"
            :key="i"
            class="flex-1 rounded-sm"
            :style="{ backgroundColor: color }"
          />
        </div>

        <div class="mt-3 flex flex-col gap-0.5">
          <span class="text-left text-sm font-semibold text-foreground">
            {{ theme.name }}
          </span>
          <span v-if="theme.description" class="text-left text-xs text-muted-foreground">
            {{ theme.description }}
          </span>
        </div>

        <div
          v-if="currentThemeId === theme.id"
          class="absolute top-3 right-3 flex h-6 w-6 items-center justify-center rounded-full bg-primary"
        >
          <Check class="h-4 w-4 text-primary-foreground" />
        </div>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { Check } from 'lucide-vue-next';
import { themes } from '@/themes';
import { useThemeStore } from '@/stores/theme';

const themeStore = useThemeStore();
const { currentThemeId } = storeToRefs(themeStore);
const { setTheme } = themeStore;
</script>

<style scoped lang="scss">
.theme-card {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 16px;
  border-radius: var(--radius);
  border: 2px solid var(--border);
  background: var(--card);
  cursor: pointer;
  font-family: inherit;
  color: inherit;

  &:hover {
    border-color: var(--muted-foreground);
  }

  &--active {
    border-color: var(--primary);

    &:hover {
      border-color: var(--primary);
    }
  }
}
</style>
