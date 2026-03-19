<template>
  <header class="flex items-center justify-between border-b border-border bg-card px-8 py-4">
    <RouterLink to="/" class="text-xl font-bold tracking-tight text-foreground no-underline">
      <span class="text-primary">just</span>type
    </RouterLink>

    <nav class="flex gap-2">
      <RouterLink
        to="/"
        class="nav-link"
        active-class="nav-link--active"
        :class="{ 'nav-link--active': $route.name === 'game' }"
      >
        <Keyboard class="h-4.5 w-4.5" />
        <span>Game</span>
      </RouterLink>

      <RouterLink to="/settings" class="nav-link" active-class="nav-link--active">
        <Settings class="h-4.5 w-4.5" />
        <span>Settings</span>
      </RouterLink>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router';
import { Keyboard, Settings } from 'lucide-vue-next';
</script>

<style scoped lang="scss">
.nav-link {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border-radius: var(--radius);
  color: var(--muted-foreground);
  text-decoration: none;
  font-size: 0.875rem;
  font-weight: 500;

  &:hover {
    background-color: var(--accent);
    color: var(--foreground);
  }

  &--active {
    background-color: var(--accent);
    color: var(--primary);
  }
}
</style>
