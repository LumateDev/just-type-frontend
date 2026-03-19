<template>
  <div class="typing-box" :class="{ 'typing-box--focused': focused }">
    <div class="typing-box__content">
      <span v-for="(char, index) in chars" :key="index" class="typing-box__char" :class="getCharClass(index)">
        <span v-if="index === currentIndex" class="typing-box__cursor" />
        {{ char === ' ' ? '\u00A0' : char }}
      </span>

      <span v-if="currentIndex >= chars.length" class="typing-box__char typing-box__char--end">
        <span class="typing-box__cursor" />
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = withDefaults(
  defineProps<{
    text: string;
    typedChars?: string[];
    currentIndex?: number;
    focused?: boolean;
  }>(),
  {
    typedChars: () => [],
    currentIndex: 0,
    focused: false,
  }
);

const chars = computed(() => props.text.split(''));

function getCharClass(index: number) {
  if (index < props.currentIndex) {
    return props.typedChars[index] === props.text[index] ? 'text-foreground' : 'text-typed-error';
  }

  return 'text-text-upcoming';
}
</script>

<style scoped lang="scss">
.typing-box {
  width: 100%;
  max-width: 960px;
  padding: 24px 28px;
  border-radius: calc(var(--radius) + 4px);
  background: var(--card);
  border: 1px solid var(--border);
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease;

  &--focused {
    border-color: var(--ring);
    box-shadow: 0 0 0 2px color-mix(in oklab, var(--ring) 25%, transparent);
  }
}

.typing-box__content {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;

  overflow: hidden;
  min-height: calc(1.7em * 3);

  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace;
  font-size: 2rem;
  line-height: 1.7;
  letter-spacing: 0.01em;
  word-break: break-word;
  user-select: none;
}

.typing-box__char {
  position: relative;
  white-space: pre;
  transition: color 0.12s ease;
}

.typing-box__char--end {
  display: inline-block;
  width: 0;
}

.typing-box__cursor {
  position: absolute;
  left: -1px;
  top: 0.1em;
  width: 2px;
  height: 1.2em;
  border-radius: 999px;
  background: var(--cursor);
  animation: typing-caret-blink 1s ease-in-out infinite;
  pointer-events: none;
}

@keyframes typing-caret-blink {
  0%,
  45% {
    opacity: 1;
  }
  50%,
  95% {
    opacity: 0.15;
  }
  100% {
    opacity: 1;
  }
}
</style>
