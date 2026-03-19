import type { CreateTypingTestOptions, TypingTest, TypingTestWord } from '../types';

const DEFAULT_WORDS_EN = [
  'ready',
  'type',
  'fast',
  'focus',
  'keyboard',
  'screen',
  'signal',
  'window',
  'system',
  'layout',
  'letter',
  'correct',
  'error',
  'cursor',
  'timing',
  'motion',
  'player',
  'simple',
  'future',
  'random',
  'speed',
  'result',
  'theme',
  'input',
  'practice',
];

const DEFAULT_WORDS_RU = [
  'текст',
  'слово',
  'клавиша',
  'скорость',
  'ошибка',
  'курсор',
  'экран',
  'буква',
  'строка',
  'игрок',
  'время',
  'фокус',
  'печать',
  'режим',
  'точность',
  'символ',
  'пример',
  'набор',
  'результат',
  'тренировка',
  'форма',
  'система',
  'окно',
  'сигнал',
  'практика',
];

function getBaseWords(language: CreateTypingTestOptions['language']) {
  return language === 'ru' ? DEFAULT_WORDS_RU : DEFAULT_WORDS_EN;
}

function applyPunctuation(words: string[], enabled: boolean) {
  if (!enabled) return words;
  return words.map((word, index) => {
    if (index % 7 === 6) return `${word},`;
    if (index === words.length - 1) return `${word}.`;
    return word;
  });
}

export function createTypingTest(options: CreateTypingTestOptions): TypingTest {
  const baseWords = getBaseWords(options.language);

  // Пока всегда берём 25 слов, но интерфейс уже готов для будущей логики
  const limitedWords = baseWords.slice(0, 25);
  const finalWords = applyPunctuation(limitedWords, options.punctuation);

  const words: TypingTestWord[] = finalWords.map((word, index) => ({
    id: `${options.language}-${index}-${word}`,
    value: word,
  }));

  return {
    words,
    text: words.map((word) => word.value).join(' '),
    options,
  };
}
