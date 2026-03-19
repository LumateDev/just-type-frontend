export type TypingLanguage = 'en' | 'ru';
export type TypingMode = 'words' | 'time';

export interface CreateTypingTestOptions {
  language: TypingLanguage;
  mode: TypingMode;
  value: number;
  punctuation: boolean;
}

export interface TypingTestWord {
  id: string;
  value: string;
}

export interface TypingTest {
  words: TypingTestWord[];
  text: string;
  options: CreateTypingTestOptions;
}
