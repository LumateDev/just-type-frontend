<template>
  <AppLayout>
    <RouterView />
  </AppLayout>
</template>

<script setup lang="ts">
import { RouterView } from 'vue-router';
import AppLayout from '@/components/layout/AppLayout.vue';
import { useTheme } from '@/composables/useTheme';

// Инициализируем тему при старте
useTheme();
</script>
