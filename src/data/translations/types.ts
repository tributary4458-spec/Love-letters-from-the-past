export type LanguageCode = 'en' | 'es' | 'fr' | 'de' | 'hi' | 'zh' | 'ja';

export interface LanguageOption {
  code: LanguageCode;
  englishName: string;
  nativeLabel: string;
  buttonLabel: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  {
    code: 'en',
    englishName: 'English',
    nativeLabel: 'English',
    buttonLabel: 'English'
  },
  {
    code: 'es',
    englishName: 'Spanish',
    nativeLabel: 'Español',
    buttonLabel: 'Español'
  },
  {
    code: 'fr',
    englishName: 'French',
    nativeLabel: 'Français',
    buttonLabel: 'Français'
  },
  {
    code: 'de',
    englishName: 'German',
    nativeLabel: 'Deutsch',
    buttonLabel: 'Deutsch'
  },
  {
    code: 'hi',
    englishName: 'Hindi (India)',
    nativeLabel: 'हिन्दी',
    buttonLabel: 'हिन्दी · Hindi'
  },
  {
    code: 'zh',
    englishName: 'Mandarin',
    nativeLabel: '中文',
    buttonLabel: '中文 · Mandarin'
  },
  {
    code: 'ja',
    englishName: 'Japanese',
    nativeLabel: '日本語',
    buttonLabel: '日本語 · Japanese'
  }
];

export interface LetterTranslation {
  title: string;
  dateWritten: string;
  location: string;
  eraLabel: string;
  salutation: string;
  body: string;
  closing: string;
  signature: string;
  provenance: string;
  postStatusNote?: string;
}

export type LanguageTranslationMap = Record<string, LetterTranslation>;
