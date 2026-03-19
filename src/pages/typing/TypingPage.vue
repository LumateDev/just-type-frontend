<template>
  <div class="flex flex-1 flex-col items-center justify-center px-6 py-10">
    <div
      class="mb-8 flex flex-wrap items-center justify-center gap-3 rounded-xl border border-border bg-card px-4 py-3"
    >
      <label class="flex items-center gap-2 text-sm text-muted-foreground">
        <span>Language</span>
        <select
          v-model="testOptions.language"
          class="rounded-md border border-border bg-background px-3 py-1.5 text-foreground outline-none"
          @change="resetTest"
        >
          <option value="en">EN</option>
          <option value="ru">RU</option>
        </select>
      </label>

      <label class="flex items-center gap-2 text-sm text-muted-foreground">
        <span>Mode</span>
        <select
          v-model="testOptions.mode"
          class="rounded-md border border-border bg-background px-3 py-1.5 text-foreground outline-none"
          @change="resetTest"
        >
          <option value="words">Words</option>
          <option value="time">Time</option>
        </select>
      </label>

      <label class="flex items-center gap-2 text-sm text-muted-foreground">
        <span>{{ testOptions.mode === 'words' ? 'Words' : 'Seconds' }}</span>
        <select
          v-model.number="testOptions.value"
          class="rounded-md border border-border bg-background px-3 py-1.5 text-foreground outline-none"
          @change="resetTest"
        >
          <option :value="10">10</option>
          <option :value="25">25</option>
          <option :value="50">50</option>
          <option :value="100">100</option>
        </select>
      </label>

      <label class="flex items-center gap-2 text-sm text-muted-foreground">
        <input v-model="testOptions.punctuation" type="checkbox" class="accent-primary" @change="resetTest" />
        <span>Punctuation</span>
      </label>

      <button
        class="rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
        @click="resetTest"
      >
        Restart
      </button>
    </div>

    <div
      ref="inputAreaRef"
      class="w-full max-w-5xl outline-none"
      tabindex="0"
      @keydown="handleKeydown"
      @focus="isFocused = true"
      @blur="isFocused = false"
      @click="focusInput"
    >
      <TypingBox :text="test.text" :typed-chars="typedChars" :current-index="currentIndex" :focused="isFocused" />
    </div>

    <div class="mt-6 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
      <span>Progress: {{ currentIndex }} / {{ test.text.length }}</span>
      <span>Errors: {{ errors }}</span>
      <span v-if="isFinished" class="text-primary font-medium">Finished</span>
    </div>

    <p class="mt-4 text-sm text-muted-foreground/70">Click the box and start typing. Backspace works too.</p>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, ref } from 'vue';
import TypingBox from './components/TypingBox.vue';
import { createTypingTest } from './lib/createTypingTest';
import type { CreateTypingTestOptions } from './types';

const testOptions = ref<CreateTypingTestOptions>({
  language: 'en',
  mode: 'words',
  value: 25,
  punctuation: false,
});

const test = computed(() => createTypingTest(testOptions.value));

const typedChars = ref<string[]>([]);
const currentIndex = ref(0);
const errors = ref(0);
const isFocused = ref(false);
const inputAreaRef = ref<HTMLElement | null>(null);

const isFinished = computed(() => currentIndex.value >= test.value.text.length);

function focusInput() {
  inputAreaRef.value?.focus();
}

function resetProgress() {
  typedChars.value = [];
  currentIndex.value = 0;
  errors.value = 0;
}

function resetTest() {
  resetProgress();

  nextTick(() => {
    focusInput();
  });
}

function handleKeydown(event: KeyboardEvent) {
  if (event.ctrlKey || event.metaKey || event.altKey) return;

  if (event.key === 'Tab') {
    event.preventDefault();
    resetTest();
    return;
  }

  if (event.key === 'Escape') {
    event.preventDefault();
    resetTest();
    return;
  }

  if (event.key === 'Backspace') {
    event.preventDefault();

    if (currentIndex.value > 0) {
      currentIndex.value -= 1;
      typedChars.value[currentIndex.value] = '';
    }

    return;
  }

  if (isFinished.value) return;
  if (event.key.length !== 1) return;

  event.preventDefault();

  const expectedChar = test.value.text[currentIndex.value];
  const typedChar = event.key;

  typedChars.value[currentIndex.value] = typedChar;

  if (typedChar !== expectedChar) {
    errors.value += 1;
  }

  currentIndex.value += 1;
}

onMounted(() => {
  focusInput();
});
</script>
