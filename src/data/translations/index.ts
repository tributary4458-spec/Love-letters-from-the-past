import type { HistoricalLetter } from '../letters';
import type { LanguageCode, LanguageTranslationMap } from './types';
import { ES_PART_1 } from './esPart1';
import { ES_PART_2 } from './esPart2';
import { FR_PART_1 } from './frPart1';
import { FR_PART_2 } from './frPart2';
import { DE_PART_1 } from './dePart1';
import { DE_PART_2 } from './dePart2';
import { HI_PART_1 } from './hiPart1';
import { HI_PART_2 } from './hiPart2';
import { ZH_PART_1 } from './zhPart1';
import { ZH_PART_2 } from './zhPart2';
import { JA_PART_1 } from './jaPart1';
import { JA_PART_2 } from './jaPart2';

export * from './types';
export { UI_TRANSLATIONS, type UiStrings } from './ui';

const LETTER_TRANSLATIONS: Partial<Record<LanguageCode, LanguageTranslationMap>> = {
  es: { ...ES_PART_1, ...ES_PART_2 },
  fr: { ...FR_PART_1, ...FR_PART_2 },
  de: { ...DE_PART_1, ...DE_PART_2 },
  hi: { ...HI_PART_1, ...HI_PART_2 },
  zh: { ...ZH_PART_1, ...ZH_PART_2 },
  ja: { ...JA_PART_1, ...JA_PART_2 }
};

export function localizeLetter(
  letter: HistoricalLetter,
  language: LanguageCode
): HistoricalLetter {
  if (language === 'en') {
    return letter;
  }

  const translation = LETTER_TRANSLATIONS[language]?.[letter.id];
  if (!translation) {
    return letter;
  }

  return {
    ...letter,
    title: translation.title,
    dateWritten: translation.dateWritten,
    location: translation.location,
    eraLabel: translation.eraLabel,
    salutation: translation.salutation,
    body: translation.body,
    closing: translation.closing,
    signature: translation.signature,
    provenance: translation.provenance,
    postStatusNote: translation.postStatusNote ?? letter.postStatusNote
  };
}

export function localizeLetters(
  letters: HistoricalLetter[],
  language: LanguageCode
): HistoricalLetter[] {
  if (language === 'en') {
    return letters;
  }
  return letters.map((letter) => localizeLetter(letter, language));
}
