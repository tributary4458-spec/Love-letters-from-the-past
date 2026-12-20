import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Languages } from 'lucide-react';
import { HISTORICAL_LETTERS, type CollectionScope } from './data/letters';
import {
  SKIN_OPTIONS,
  SKIN_THEMES,
  resolveSkinForLetter,
  type SkinPreference
} from './data/skins';
import {
  LANGUAGE_OPTIONS,
  UI_TRANSLATIONS,
  localizeLetters,
  type LanguageCode
} from './data/translations';
import { ambientEngine, type KeystrokeSoundStyle } from './audio/ambientEngine';
import { TopBar } from './components/TopBar';
import { InteractiveSceneFrame } from './components/InteractiveSceneFrame';
import { SoundscapeControls } from './components/SoundscapeControls';
import { TypingLetterSheet, type TypingSessionResult } from './components/TypingLetterSheet';
import { LetterArchiveSection } from './components/LetterArchiveSection';
import { KeepsakesSection } from './components/KeepsakesSection';
import './styles/loveLetters.css';

const STORAGE_KEY_RESULTS = 'typingdrills_love_letters_results_v1';
const STORAGE_KEY_THEME = 'typingdrills_love_letters_dark_v1';
const STORAGE_KEY_SKIN = 'typingdrills_love_letters_skin_v1';
const STORAGE_KEY_LANG = 'typingdrills_love_letters_lang_v1';

export interface LoveLettersSectionProps {
  /** Render full standalone header & footer (set false when embedded inside typingdrills.net) */
  standalone?: boolean;
  /** Optional initial correspondence collection tab */
  initialCollection?: CollectionScope;
  /** Optional initial letter ID */
  initialLetterId?: string;
  /** Optional initial typing language */
  initialLanguage?: LanguageCode;
  /** Optional host theme hint ('light' | 'dark') if typingdrills.net manages theme */
  hostTheme?: 'light' | 'dark';
  /** Optional callback fired whenever a user completes transcribing a letter */
  onSessionComplete?: (result: TypingSessionResult) => void;
  /** Optional callback to return to the main typingdrills.net drills view */
  onBackToSite?: () => void;
  /** Optional extra CSS class on the outer section container */
  className?: string;
}

export const LoveLettersSection: React.FC<LoveLettersSectionProps> = ({
  standalone = false,
  initialCollection = 'all',
  initialLetterId,
  initialLanguage,
  hostTheme,
  onSessionComplete,
  onBackToSite,
  className = ''
}) => {
  const [collectionScope, setCollectionScope] = useState<CollectionScope>(initialCollection);
  const [activeLetterId, setActiveLetterId] = useState<string>(() => {
    if (initialLetterId && HISTORICAL_LETTERS.some((l) => l.id === initialLetterId)) {
      return initialLetterId;
    }
    if (initialCollection === 'exchanges') {
      const firstPair = HISTORICAL_LETTERS.find((l) => Boolean(l.pairedLetterId));
      if (firstPair) return firstPair.id;
    } else if (initialCollection !== 'all') {
      const firstMatch = HISTORICAL_LETTERS.find((l) => l.collection === initialCollection);
      if (firstMatch) return firstMatch.id;
    }
    return HISTORICAL_LETTERS[0].id;
  });

  const [activeSection, setActiveSection] = useState<'practice' | 'archive' | 'keepsakes' | 'about'>('practice');
  const [progress, setProgress] = useState(0);
  const [keystrokePulse, setKeystrokePulse] = useState(0);

  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [volume, setVolume] = useState(0.45);
  const [soundStyle, setSoundStyle] = useState<KeystrokeSoundStyle>('quill');

  const [skinPreference, setSkinPreference] = useState<SkinPreference>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_SKIN) as SkinPreference | null;
      return saved &&
        ['writer', 'notebook', 'indian-heritage', 'regal', 'wartorn', 'letterhead'].includes(
          saved
        )
        ? saved
        : 'writer';
    } catch {
      return 'writer';
    }
  });

  const [isDark, setIsDark] = useState<boolean>(() => {
    if (hostTheme) return hostTheme === 'dark';
    try {
      return localStorage.getItem(STORAGE_KEY_THEME) === 'true';
    } catch {
      return false;
    }
  });

  const [language, setLanguage] = useState<LanguageCode>(() => {
    if (initialLanguage) return initialLanguage;
    try {
      const saved = localStorage.getItem(STORAGE_KEY_LANG) as LanguageCode | null;
      return saved && ['en', 'es', 'fr', 'de', 'hi', 'zh', 'ja'].includes(saved) ? saved : 'en';
    } catch {
      return 'en';
    }
  });

  const [resultsMap, setResultsMap] = useState<Record<string, TypingSessionResult>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_RESULTS);
      return raw ? (JSON.parse(raw) as Record<string, TypingSessionResult>) : {};
    } catch {
      return {};
    }
  });

  const localizedLetters = useMemo(
    () => localizeLetters(HISTORICAL_LETTERS, language),
    [language]
  );
  const ui = UI_TRANSLATIONS[language];

  const activeLetter =
    localizedLetters.find((l) => l.id === activeLetterId) ?? localizedLetters[0];

  const pairedLetter = activeLetter.pairedLetterId
    ? localizedLetters.find((l) => l.id === activeLetter.pairedLetterId)
    : undefined;

  const resolvedSkin = resolveSkinForLetter(skinPreference, activeLetter.id);
  const skinTheme = SKIN_THEMES[resolvedSkin];

  // Ensure editorial & multilingual Google Fonts load automatically even when embedded in a host app
  useEffect(() => {
    const fontHref =
      'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,400;1,500;1,600&family=JetBrains+Mono:wght@400;500&family=Noto+Serif+Devanagari:wght@400;500;600;700&family=Noto+Serif+JP:wght@400;500;600;700&family=Noto+Serif+SC:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap';
    const existing = document.querySelector(
      'link[data-love-letters-fonts="true"], link[href*="Noto+Serif+JP"]'
    );
    if (!existing) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = fontHref;
      link.setAttribute('data-love-letters-fonts', 'true');
      document.head.appendChild(link);
    }
  }, []);

  // Sync if hostTheme prop changes explicitly
  useEffect(() => {
    if (hostTheme) {
      setIsDark(hostTheme === 'dark');
    }
  }, [hostTheme]);

  // Persist dark mode locally without mutating document.documentElement
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_THEME, String(isDark));
    } catch {
      // Ignore storage failures
    }
  }, [isDark]);

  // Persist chosen skin
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_SKIN, skinPreference);
    } catch {
      // Ignore storage failures
    }
  }, [skinPreference]);

  // Persist chosen typing language
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_LANG, language);
    } catch {
      // Ignore storage failures
    }
  }, [language]);

  // Switch musical score mood smoothly when changing letters
  useEffect(() => {
    ambientEngine.setMood(activeLetter.musicMood);
  }, [activeLetter.musicMood]);

  // Clean up audio cleanly whenever user navigates away from this section
  useEffect(() => {
    return () => {
      ambientEngine.stop();
    };
  }, []);

  const handleToggleMusic = () => {
    if (isMusicPlaying) {
      ambientEngine.stop();
      setIsMusicPlaying(false);
    } else {
      ambientEngine.setVolume(volume);
      ambientEngine.start(activeLetter.musicMood);
      setIsMusicPlaying(true);
    }
  };

  const handleVolumeChange = (nextVol: number) => {
    setVolume(nextVol);
    ambientEngine.setVolume(nextVol);
  };

  const handleProgressChange = useCallback((nextProgress: number, pulse: number) => {
    setProgress(nextProgress);
    setKeystrokePulse(pulse);
    ambientEngine.syncTypingProgress(nextProgress);
  }, []);

  const handleCompleteLetter = (result: TypingSessionResult) => {
    setResultsMap((prev) => {
      const existing = prev[result.letterId];
      const bestWpm = existing ? Math.max(existing.wpm, result.wpm) : result.wpm;
      const bestAccuracy = existing ? Math.max(existing.accuracy, result.accuracy) : result.accuracy;
      const nextMap: Record<string, TypingSessionResult> = {
        ...prev,
        [result.letterId]: {
          ...result,
          wpm: bestWpm,
          accuracy: bestAccuracy
        }
      };
      try {
        localStorage.setItem(STORAGE_KEY_RESULTS, JSON.stringify(nextMap));
      } catch {
        // Ignore storage failures
      }
      return nextMap;
    });
    onSessionComplete?.(result);
  };

  const handleSelectLetter = (letterId: string) => {
    setActiveLetterId(letterId);
    setActiveSection('practice');
    window.requestAnimationFrame(() => {
      const el = document.getElementById('ll-desk') ?? document.getElementById('ll-practice');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const getOrderedExchanges = () =>
    HISTORICAL_LETTERS.filter((l) => Boolean(l.pairedLetterId)).sort((a, b) => {
      const tA = a.threadId ?? a.id;
      const tB = b.threadId ?? b.id;
      if (tA !== tB) return tA.localeCompare(tB);
      return a.threadRole === 'original' ? -1 : 1;
    });

  const handleSwitchScope = (scope: CollectionScope) => {
    setCollectionScope(scope);
    if (scope === 'exchanges') {
      const pairs = getOrderedExchanges();
      if (pairs.length > 0 && !activeLetter.pairedLetterId) {
        setActiveLetterId(pairs[0].id);
      }
    } else if (scope !== 'all') {
      const matching = HISTORICAL_LETTERS.filter((l) => l.collection === scope);
      if (matching.length > 0 && activeLetter.collection !== scope) {
        setActiveLetterId(matching[0].id);
      }
    }
  };

  const handleNextLetter = () => {
    const pool =
      collectionScope === 'all'
        ? HISTORICAL_LETTERS
        : collectionScope === 'exchanges'
          ? getOrderedExchanges()
          : HISTORICAL_LETTERS.filter((l) => l.collection === collectionScope);
    const list = pool.length > 0 ? pool : HISTORICAL_LETTERS;
    const idx = list.findIndex((l) => l.id === activeLetter.id);
    const next = list[(idx + 1) % list.length];
    handleSelectLetter(next.id);
  };

  const handleNavigate = (section: 'practice' | 'archive' | 'keepsakes' | 'about') => {
    setActiveSection(section);
    const el = document.getElementById(`ll-${section}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleResetProgress = () => {
    setResultsMap({});
    try {
      localStorage.removeItem(STORAGE_KEY_RESULTS);
    } catch {
      // Ignore storage failures
    }
  };

  return (
    <div
      className={`love-letters-root ${isDark ? 'dark' : ''} ${standalone ? 'min-h-screen' : ''} text-[#1C1917] dark:text-[#EFE9DF] transition-colors duration-300 flex flex-col ${skinTheme.pageBgClass} ${className}`}
    >
      {standalone && (
        <TopBar
          activeSection={activeSection}
          nextLetterLabel={ui.nextLetter}
          onNavigate={handleNavigate}
          onNextLetter={handleNextLetter}
        />
      )}

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-6 py-8 sm:py-10">
        {/* Embedded sub-navigation bar when mounted inside typingdrills.net */}
        {!standalone && (
          <div className="mb-6 pb-3 border-b border-[#E4DDD0] dark:border-[#2E2824] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              {onBackToSite && (
                <button
                  type="button"
                  onClick={onBackToSite}
                  className="inline-flex items-center gap-1.5 text-xs font-ui font-medium text-[#6E655B] dark:text-[#9E9387] hover:text-[#1C1917] dark:hover:text-[#EFE9DF] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to Typing Drills</span>
                </button>
              )}
              <nav aria-label="Love Letters section navigation" className="flex items-center gap-5">
                {(
                  [
                    { id: 'practice', label: 'Practice' },
                    { id: 'archive', label: 'Archive' },
                    { id: 'keepsakes', label: 'Keepsakes' },
                    { id: 'about', label: 'About' }
                  ] as const
                ).map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavigate(item.id)}
                      className={`text-xs font-ui transition-colors cursor-pointer whitespace-nowrap shrink-0 border-b pb-0.5 ${
                        isActive
                          ? 'text-[#1C1917] dark:text-[#EFE9DF] border-[#881D2B] dark:border-[#C43B4D] font-medium'
                          : 'text-[#6E655B] dark:text-[#9E9387] border-transparent hover:text-[#1C1917] dark:hover:text-[#EFE9DF]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </nav>
            </div>

            <button
              type="button"
              onClick={handleNextLetter}
              className="px-3.5 py-1.5 rounded-md text-xs font-medium bg-[#881D2B] hover:bg-[#701622] dark:bg-[#A62839] dark:hover:bg-[#8E202F] text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {ui.nextLetter}
            </button>
          </div>
        )}

        {/* Editorial Title Header & Language / Collection / Skin Toolbar */}
        <section id="ll-practice" className="pb-8 scroll-mt-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E4DDD0] dark:border-[#2E2824] pb-6">
            <div>
              <p className="text-xs font-ui text-[#6E655B] dark:text-[#9E9387] tracking-wide">
                {ui.studioTag}
              </p>
              <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#1C1917] dark:text-[#EFE9DF] mt-1 tracking-tight text-balance">
                {ui.heading}
              </h1>
            </div>
            <p className="text-sm font-ui text-[#6E655B] dark:text-[#9E9387] max-w-md leading-relaxed">
              {ui.subtitle}
            </p>
          </div>

          {/* Language Selector Bar */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#EAE3D7] dark:border-[#24201C]">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-ui text-[#6E655B] dark:text-[#9E9387]">
                <Languages className="w-3.5 h-3.5" />
                <span>{ui.languageLabel}</span>
              </span>
              <div
                role="tablist"
                aria-label="Choose correspondence typing language"
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#EAE3D7] dark:bg-[#1D1917]"
              >
                {LANGUAGE_OPTIONS.map((langOpt) => {
                  const isActive = language === langOpt.code;
                  return (
                    <button
                      key={langOpt.code}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setLanguage(langOpt.code)}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-[#881D2B] dark:bg-[#A62839] text-white shadow-xs'
                          : 'text-[#6E655B] dark:text-[#9E9387] hover:text-[#1C1917] dark:hover:text-[#EFE9DF]'
                      }`}
                    >
                      {langOpt.buttonLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Workspace Toolbar: Collection Edition & Stationery Skin */}
          <div className="mt-4 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-ui text-[#6E655B] dark:text-[#9E9387]">
                {ui.editionLabel}
              </span>
              <div
                role="tablist"
                aria-label="Choose correspondence collection"
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#EAE3D7] dark:bg-[#1D1917]"
              >
                {(
                  [
                    { id: 'all', label: 'All Letters' },
                    { id: 'exchanges', label: 'Back & Forth' },
                    { id: 'victorian-gilded', label: 'Victorian & Gilded' },
                    { id: 'medieval', label: 'Medieval' },
                    { id: 'american-frontier', label: 'Frontier & Civil War' },
                    { id: 'clans-tudor', label: 'Highlander, Viking & Tudor' },
                    { id: 'portuguese-1765', label: 'Portuguese 1765' },
                    { id: 'greek-eras', label: 'Greek Eras' },
                    { id: 'diplomatic', label: 'Diplomatic' },
                    { id: 'death-row', label: 'Death Row' },
                    { id: 'black-heritage', label: '80s & Black Culture' },
                    { id: 'behind-bars', label: 'Behind Bars' },
                    { id: 'indian-cinema', label: 'Indian Cinema' },
                    { id: 'japanese', label: 'Japanese' },
                    { id: 'world', label: 'World Classics' }
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={collectionScope === tab.id}
                    onClick={() => handleSwitchScope(tab.id)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      collectionScope === tab.id
                        ? 'bg-[#FFFDF9] dark:bg-[#2A2420] text-[#1C1917] dark:text-[#EFE9DF] shadow-xs'
                        : 'text-[#6E655B] dark:text-[#9E9387] hover:text-[#1C1917] dark:hover:text-[#EFE9DF]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-ui text-[#6E655B] dark:text-[#9E9387]">
                {ui.skinLabel} · {skinTheme.name}
              </span>
              <div
                role="tablist"
                aria-label="Choose stationery layout skin"
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#EAE3D7] dark:bg-[#1D1917]"
              >
                {SKIN_OPTIONS.map((option) => {
                  const isActive = skinPreference === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSkinPreference(option.id)}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-[#FFFDF9] dark:bg-[#2A2420] text-[#1C1917] dark:text-[#EFE9DF] shadow-xs'
                          : 'text-[#6E655B] dark:text-[#9E9387] hover:text-[#1C1917] dark:hover:text-[#EFE9DF]'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Primary Split Desk: Living Interactive Scene Frame + Tactile Typing Parchment */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Living Scene Tableau & Ambient Music Controls */}
            <div className="lg:col-span-5 lg:sticky lg:top-6 space-y-5">
              <InteractiveSceneFrame
                letter={activeLetter}
                progress={progress}
                keystrokePulse={keystrokePulse}
              />

              <SoundscapeControls
                letter={activeLetter}
                isMusicPlaying={isMusicPlaying}
                volume={volume}
                soundStyle={soundStyle}
                isDark={isDark}
                onToggleMusic={handleToggleMusic}
                onVolumeChange={handleVolumeChange}
                onSoundStyleChange={setSoundStyle}
                onToggleTheme={() => setIsDark((d) => !d)}
              />
            </div>

            {/* Right Column: Tactile Cotton-Paper Letter Typing Desk */}
            <div className="lg:col-span-7">
              <TypingLetterSheet
                letter={activeLetter}
                pairedLetter={pairedLetter}
                skin={resolvedSkin}
                soundStyle={soundStyle}
                language={language}
                ui={ui}
                bestResult={resultsMap[activeLetter.id]}
                onProgressChange={handleProgressChange}
                onComplete={handleCompleteLetter}
                onNextLetter={handleNextLetter}
                onOpenPairedLetter={handleSelectLetter}
              />
            </div>
          </div>
        </section>

        {/* Archive Gallery */}
        <LetterArchiveSection
          letters={localizedLetters}
          activeLetterId={activeLetter.id}
          resultsMap={resultsMap}
          ui={ui}
          onSelectLetter={handleSelectLetter}
        />

        {/* Personal Keepsakes & About */}
        <KeepsakesSection
          letters={localizedLetters}
          resultsMap={resultsMap}
          onSelectLetter={handleSelectLetter}
          onResetProgress={handleResetProgress}
        />
      </main>

      {standalone && (
        <footer className="border-t border-[#E4DDD0] dark:border-[#2E2824] py-6">
          <div className="max-w-[1280px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-ui text-[#6E655B] dark:text-[#9E9387]">
            <span>typingdrills.net · Love Letters from the Past</span>
            <span>Historical texts curated for quiet keyboard mastery</span>
          </div>
        </footer>
      )}
    </div>
  );
};

export default LoveLettersSection;
