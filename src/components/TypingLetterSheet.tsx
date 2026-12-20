import React, { useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw, ArrowRight, ArrowLeft, Check } from 'lucide-react';
import type { HistoricalLetter } from '../data/letters';
import type { KeystrokeSoundStyle } from '../audio/ambientEngine';
import { ambientEngine } from '../audio/ambientEngine';
import {
  SKIN_THEMES,
  WRITER_PALETTES,
  type ResolvedSkin
} from '../data/skins';
import {
  UI_TRANSLATIONS,
  type LanguageCode,
  type UiStrings
} from '../data/translations';
import { LetterSkinDecorations } from './LetterSkinDecorations';
import { BlackSmokeTransition } from './BlackSmokeTransition';

export interface TypingSessionResult {
  letterId: string;
  wpm: number;
  accuracy: number;
  durationSec: number;
  completedAt: string;
}

interface TypingLetterSheetProps {
  letter: HistoricalLetter;
  pairedLetter?: HistoricalLetter;
  skin: ResolvedSkin;
  soundStyle: KeystrokeSoundStyle;
  language?: LanguageCode;
  ui?: UiStrings;
  bestResult?: TypingSessionResult;
  onProgressChange: (progressPercent: number, keystrokePulse: number) => void;
  onComplete: (result: TypingSessionResult) => void;
  onNextLetter: () => void;
  onOpenPairedLetter?: (letterId: string) => void;
}

interface GraphemeParagraph {
  start: number;
  clusters: string[];
  breakIndex: number | null;
}

const ZH_PUNCTUATION_EQUIV: Record<string, string[]> = {
  '，': [','],
  '。': ['.'],
  '？': ['?'],
  '！': ['!'],
  '：': [':'],
  '；': [';'],
  '（': ['('],
  '）': [')'],
  '‘': ["'"],
  '’': ["'"],
  '“': ['"'],
  '”': ['"'],
  '—': ['-'],
  '－': ['-']
};

const JP_PUNCTUATION_EQUIV: Record<string, string[]> = {
  '、': [','],
  '。': ['.'],
  '？': ['?'],
  '！': ['!'],
  '：': [':'],
  '；': [';'],
  '（': ['('],
  '）': [')'],
  '「': ['"', '['],
  '」': ['"', ']'],
  '『': ['"', '['],
  '』': ['"', ']'],
  '・': ['/', '·'],
  '〜': ['~', '-'],
  'ー': ['-'],
  '—': ['-']
};

const COMMON_EQUIV: Record<string, string[]> = {
  '’': ["'"],
  '‘': ["'"],
  '“': ['"'],
  '”': ['"'],
  '—': ['-'],
  '–': ['-']
};

function splitGraphemes(text: string, lang: LanguageCode): string[] {
  const normalized = text.normalize('NFC');
  const IntlWithSegmenter = Intl as unknown as {
    Segmenter?: new (
      locale?: string,
      options?: { granularity: 'grapheme' | 'word' | 'sentence' }
    ) => { segment: (input: string) => Iterable<{ segment: string }> };
  };

  if (typeof IntlWithSegmenter.Segmenter === 'function') {
    const segmenter = new IntlWithSegmenter.Segmenter(lang, { granularity: 'grapheme' });
    return Array.from(segmenter.segment(normalized), (s) => s.segment);
  }

  return Array.from(normalized);
}

function isFlexibleCharEquivalent(
  typedFirst: string,
  expectedCluster: string,
  language: LanguageCode
): boolean {
  if (expectedCluster === '\n') {
    return typedFirst === '\n' || typedFirst === ' ';
  }

  if (expectedCluster === ' ') {
    return typedFirst === '\n';
  }

  if (language === 'hi' && expectedCluster === '।' && typedFirst === '.') {
    return true;
  }

  if (language === 'zh') {
    const allowed = ZH_PUNCTUATION_EQUIV[expectedCluster];
    if (allowed && allowed.includes(typedFirst)) {
      return true;
    }
  }

  if (language === 'ja') {
    const allowed = JP_PUNCTUATION_EQUIV[expectedCluster];
    if (allowed && allowed.includes(typedFirst)) {
      return true;
    }
  }

  const commonAllowed = COMMON_EQUIV[expectedCluster];
  if (commonAllowed && commonAllowed.includes(typedFirst)) {
    return true;
  }

  return false;
}

function getScrollContainer(el: HTMLElement): HTMLElement | Window {
  let parent = el.parentElement;
  while (parent && parent !== document.body && parent !== document.documentElement) {
    const style = window.getComputedStyle(parent);
    const overflowY = style.overflowY;
    if (
      (overflowY === 'auto' || overflowY === 'scroll' || overflowY === 'overlay') &&
      parent.scrollHeight > parent.clientHeight + 2
    ) {
      return parent;
    }
    parent = parent.parentElement;
  }
  return window;
}

const STICKY_BAR_BG: Record<ResolvedSkin, string> = {
  notebook: 'bg-[#FFFDF8]/95 dark:bg-[#19191B]/95',
  regal: 'bg-[#FDF8EC]/95 dark:bg-[#1B1713]/95',
  wartorn: 'bg-[#EFE5D1]/95 dark:bg-[#1D1916]/95',
  letterhead: 'bg-[#FFFDF9]/95 dark:bg-[#18171A]/95',
  'indian-heritage': 'bg-[#FFF9ED]/95 dark:bg-[#1E1614]/95'
};

export const TypingLetterSheet: React.FC<TypingLetterSheetProps> = ({
  letter,
  pairedLetter,
  skin,
  soundStyle,
  language = 'en',
  ui = UI_TRANSLATIONS.en,
  bestResult,
  onProgressChange,
  onComplete,
  onNextLetter,
  onOpenPairedLetter
}) => {
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const innerFrameRef = useRef<HTMLDivElement | null>(null);
  const stickyHeaderRef = useRef<HTMLDivElement | null>(null);
  const activeCharRef = useRef<HTMLSpanElement | null>(null);
  const isComposingRef = useRef(false);
  const hasUserTypedOrFocusedRef = useRef(false);
  const lastScrolledLineYRef = useRef<number | null>(null);
  const isInitialMountRef = useRef(true);
  const lastScrollBehaviorTimeRef = useRef(0);

  const [typedIndex, setTypedIndex] = useState(0);
  const [partialBuffer, setPartialBuffer] = useState('');
  const [composingText, setComposingText] = useState('');
  const [totalKeystrokes, setTotalKeystrokes] = useState(0);
  const [correctKeystrokes, setCorrectKeystrokes] = useState(0);
  const [hasError, setHasError] = useState(false);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [isFocused, setIsFocused] = useState(false);
  const [pulseCount, setPulseCount] = useState(0);
  const [finishedResult, setFinishedResult] = useState<TypingSessionResult | null>(null);

  const targetText = useMemo(() => letter.body.normalize('NFC'), [letter.body]);
  const targetClusters = useMemo(
    () => splitGraphemes(targetText, language),
    [targetText, language]
  );

  const theme = SKIN_THEMES[skin];
  const writerPalette = WRITER_PALETTES[letter.id] ?? {
    primary: '#881D2B',
    secondary: '#B45309',
    floral: '#BE185D',
    stampText: `${letter.year}`
  };

  // Identify the paragraph break that turns Page I into Page II
  const { newlineIndices, pageBreakIndex } = useMemo(() => {
    const indices: number[] = [];
    for (let i = 0; i < targetClusters.length; i++) {
      if (targetClusters[i] === '\n') indices.push(i);
    }
    const midBreak =
      indices.length >= 2
        ? indices[Math.floor(indices.length / 2)]
        : indices.length === 1
          ? indices[0]
          : -1;
    return { newlineIndices: indices, pageBreakIndex: midBreak };
  }, [targetClusters]);

  const hasTwoPages = pageBreakIndex !== -1;
  const currentPage = hasTwoPages && typedIndex > pageBreakIndex ? 2 : 1;

  // Sync hidden textarea directly to the active character so mobile keyboards & IME popups follow your line
  const syncTextareaAnchor = () => {
    const inputEl = inputRef.current;
    const charEl = activeCharRef.current;
    const frameEl = innerFrameRef.current;
    if (!inputEl || !charEl || !frameEl) return;

    const charRect = charEl.getBoundingClientRect();
    const frameRect = frameEl.getBoundingClientRect();
    const top = Math.max(0, Math.round(charRect.top - frameRect.top));
    const left = Math.max(0, Math.round(charRect.left - frameRect.left));
    inputEl.style.top = `${top}px`;
    inputEl.style.left = `${left}px`;
  };

  // Scroll smoothly only when the active character leaves the comfortable reading zone
  const ensureActiveLineVisible = (options?: { force?: boolean; instant?: boolean }) => {
    const charEl = activeCharRef.current;
    if (!charEl) return;

    const force = options?.force ?? false;
    const scrollTarget = getScrollContainer(charEl);
    const charRect = charEl.getBoundingClientRect();
    const stickyHeight = stickyHeaderRef.current?.getBoundingClientRect().height ?? 0;

    const vv = window.visualViewport;
    const vvTop = vv ? vv.offsetTop : 0;
    const vvBottom = vv ? vv.offsetTop + vv.height : window.innerHeight;

    let visibleTop = vvTop;
    let visibleBottom = vvBottom;
    let currentScrollTop = window.scrollY;

    if (scrollTarget instanceof HTMLElement) {
      const containerRect = scrollTarget.getBoundingClientRect();
      visibleTop = Math.max(visibleTop, containerRect.top);
      visibleBottom = Math.min(visibleBottom, containerRect.bottom);
      currentScrollTop = scrollTarget.scrollTop;
    }

    const viewHeight = visibleBottom - visibleTop;
    if (viewHeight < 120) return;

    // Account for the sticky metrics ribbon so the active line never hides behind it
    const headerClearance = stickyHeight > 0 ? stickyHeight + 24 : 32;
    const safeTop = visibleTop + Math.min(headerClearance, viewHeight * 0.28);
    // Keep ~40% of visible height BELOW the active line so upcoming text & keyboards never obscure typing
    const safeBottom = visibleTop + Math.max(viewHeight * 0.6, headerClearance + 56);

    const charRowDocY = Math.round(charRect.top + currentScrollTop);
    const outOfView = charRect.top < safeTop || charRect.bottom > safeBottom;

    if (!force && !outOfView) {
      return;
    }

    // Avoid cancelling an active smooth scroll animation when still typing across the same line
    const now = performance.now();
    const recentlyScrolledThisLine =
      lastScrolledLineYRef.current !== null &&
      Math.abs(charRowDocY - lastScrolledLineYRef.current) < 10 &&
      now - lastScrollBehaviorTimeRef.current < 500;
    if (!force && recentlyScrolledThisLine) {
      return;
    }

    // Place the active line comfortably ~36% down from the top of the visible reading area
    const desiredViewportY = visibleTop + Math.max(headerClearance + 8, Math.round(viewHeight * 0.36));
    const delta = charRect.top - desiredViewportY;
    if (Math.abs(delta) < 10) return;

    const rapidScroll = now - lastScrollBehaviorTimeRef.current < 300;
    lastScrolledLineYRef.current = charRowDocY;
    lastScrollBehaviorTimeRef.current = now;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior: ScrollBehavior =
      options?.instant || prefersReduced || rapidScroll ? 'auto' : 'smooth';

    scrollTarget.scrollBy({ top: delta, behavior });
  };

  // Reset state cleanly when switching letters or languages
  useEffect(() => {
    isComposingRef.current = false;
    hasUserTypedOrFocusedRef.current = false;
    lastScrolledLineYRef.current = null;
    setTypedIndex(0);
    setPartialBuffer('');
    setComposingText('');
    setTotalKeystrokes(0);
    setCorrectKeystrokes(0);
    setHasError(false);
    setStartTime(null);
    setElapsedSec(0);
    setFinishedResult(null);
    onProgressChange(0, 0);

    const isFinePointer = window.matchMedia?.('(pointer: fine)').matches;
    if (inputRef.current) {
      inputRef.current.value = '';
      // Avoid popping open mobile virtual keyboards unexpectedly on initial page load
      if (!isInitialMountRef.current || isFinePointer) {
        if (isFinePointer) {
          inputRef.current.focus({ preventScroll: true });
        }
      }
    }
    isInitialMountRef.current = false;
  }, [letter.id, language, onProgressChange]);

  // Live timer while actively typing
  useEffect(() => {
    if (!startTime || finishedResult) return;
    const interval = window.setInterval(() => {
      setElapsedSec(Math.max(1, Math.floor((Date.now() - startTime) / 1000)));
    }, 250);
    return () => window.clearInterval(interval);
  }, [startTime, finishedResult]);

  // Follow the active character smoothly whenever typing progresses (not on initial page mount)
  useEffect(() => {
    syncTextareaAnchor();
    if (!hasUserTypedOrFocusedRef.current && typedIndex === 0) return;

    const rafId = window.requestAnimationFrame(() => {
      syncTextareaAnchor();
      ensureActiveLineVisible();
    });
    return () => window.cancelAnimationFrame(rafId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [typedIndex, letter.id, language]);

  // Keep active line visible above mobile on-screen keyboard when visualViewport resizes
  useEffect(() => {
    if (!isFocused || finishedResult) return;
    const vv = window.visualViewport;
    if (!vv) return;

    let timer = 0;
    const handleViewportChange = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        syncTextareaAnchor();
        ensureActiveLineVisible({ force: true });
      }, 90);
    };

    vv.addEventListener('resize', handleViewportChange);
    return () => {
      window.clearTimeout(timer);
      vv.removeEventListener('resize', handleViewportChange);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFocused, finishedResult]);

  const focusDesk = () => {
    hasUserTypedOrFocusedRef.current = true;
    syncTextareaAnchor();
    inputRef.current?.focus({ preventScroll: true });
    window.requestAnimationFrame(() => {
      syncTextareaAnchor();
      ensureActiveLineVisible();
    });
  };

  const handleRestart = () => {
    isComposingRef.current = false;
    hasUserTypedOrFocusedRef.current = true;
    lastScrolledLineYRef.current = null;
    setTypedIndex(0);
    setPartialBuffer('');
    setComposingText('');
    setTotalKeystrokes(0);
    setCorrectKeystrokes(0);
    setHasError(false);
    setStartTime(null);
    setElapsedSec(0);
    setFinishedResult(null);
    onProgressChange(0, 0);
    if (inputRef.current) {
      inputRef.current.value = '';
      inputRef.current.focus({ preventScroll: true });
    }
    window.requestAnimationFrame(() => {
      syncTextareaAnchor();
      ensureActiveLineVisible({ force: true });
    });
  };

  const charsPerWord = language === 'zh' || language === 'ja' ? 2 : 5;

  const processInputText = (rawText: string) => {
    if (finishedResult || !rawText) return;
    hasUserTypedOrFocusedRef.current = true;

    let remaining = rawText.replace(/\r\n?/g, '\n').normalize('NFC');
    if (!remaining) return;

    const now = Date.now();
    const effectiveStart = startTime ?? now;
    if (!startTime) {
      setStartTime(now);
    }

    let cursor = typedIndex;
    let partial = partialBuffer;
    let runningTotal = totalKeystrokes;
    let runningCorrect = correctKeystrokes;
    let runningPulse = pulseCount;
    let advancedAny = false;
    let errored = false;

    while (remaining.length > 0 && cursor < targetClusters.length) {
      const expected = targetClusters[cursor];
      const expectedNorm = expected.normalize('NFC');
      const combined = partial + remaining;

      if (combined.startsWith(expectedNorm)) {
        const consumedFromRemaining = expectedNorm.length - partial.length;
        remaining = remaining.slice(Math.max(0, consumedFromRemaining));
        partial = '';
        cursor += 1;
        runningTotal += 1;
        runningCorrect += 1;
        runningPulse += 1;
        advancedAny = true;
        errored = false;
        continue;
      }

      if (partial.length === 0) {
        const firstCodePoint = Array.from(remaining)[0];
        if (firstCodePoint && isFlexibleCharEquivalent(firstCodePoint, expectedNorm, language)) {
          remaining = remaining.slice(firstCodePoint.length);
          cursor += 1;
          runningTotal += 1;
          runningCorrect += 1;
          runningPulse += 1;
          advancedAny = true;
          errored = false;
          continue;
        }
      }

      // Support key-by-key non-IME keyboards (e.g. Hindi Inscript) building a multi-codepoint cluster
      if (expectedNorm.length > 1 && expectedNorm.startsWith(combined)) {
        partial = combined;
        remaining = '';
        runningTotal += 1;
        runningCorrect += 1;
        advancedAny = true;
        errored = false;
        break;
      }

      // Mismatch
      runningTotal += 1;
      errored = true;
      break;
    }

    setTotalKeystrokes(runningTotal);
    setCorrectKeystrokes(runningCorrect);
    setPartialBuffer(partial);
    setHasError(errored);

    if (errored) {
      ambientEngine.playKeystroke(soundStyle, true);
    } else if (advancedAny) {
      ambientEngine.playKeystroke(soundStyle, false);
    }

    if (cursor !== typedIndex) {
      setTypedIndex(cursor);
      setPulseCount(runningPulse);
      const nextProgress = (cursor / targetClusters.length) * 100;
      onProgressChange(nextProgress, runningPulse);

      if (cursor === targetClusters.length) {
        const finalSec = Math.max(1, Math.round((now - effectiveStart) / 1000));
        const minutes = Math.max(finalSec / 60, 1 / 60);
        const finalWpm = Math.round(cursor / charsPerWord / minutes);
        const finalAcc = Math.round((runningCorrect / runningTotal) * 100);
        const result: TypingSessionResult = {
          letterId: letter.id,
          wpm: finalWpm,
          accuracy: finalAcc,
          durationSec: finalSec,
          completedAt: new Date().toISOString()
        };
        setElapsedSec(finalSec);
        setFinishedResult(result);
        onComplete(result);
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.nativeEvent.isComposing || isComposingRef.current || e.keyCode === 229) {
      return;
    }

    if (e.key === 'Backspace') {
      e.preventDefault();
      if (hasError) {
        setHasError(false);
      } else if (partialBuffer.length > 0) {
        setPartialBuffer((prev) => prev.slice(0, -1));
      } else if (typedIndex > 0 && !finishedResult) {
        const nextIndex = typedIndex - 1;
        setTypedIndex(nextIndex);
        onProgressChange((nextIndex / targetClusters.length) * 100, pulseCount);
      }
      return;
    }

    if (e.key === 'Enter' || e.code === 'Enter' || e.code === 'NumpadEnter') {
      e.preventDefault();
      processInputText('\n');
    }
  };

  const handleCompositionStart = () => {
    isComposingRef.current = true;
    setComposingText('');
  };

  const handleCompositionUpdate = (e: React.CompositionEvent<HTMLTextAreaElement>) => {
    setComposingText(e.data ?? '');
  };

  const handleCompositionEnd = (e: React.CompositionEvent<HTMLTextAreaElement>) => {
    isComposingRef.current = false;
    setComposingText('');
    const committed = e.data || e.currentTarget.value;
    e.currentTarget.value = '';
    if (committed) {
      processInputText(committed);
    }
  };

  const handleInput = (e: React.FormEvent<HTMLTextAreaElement>) => {
    const nativeEvt = e.nativeEvent as InputEvent | undefined;
    if (nativeEvt?.isComposing || isComposingRef.current) {
      return;
    }
    if (
      nativeEvt?.inputType === 'insertLineBreak' ||
      nativeEvt?.inputType === 'insertParagraph'
    ) {
      e.currentTarget.value = '';
      processInputText('\n');
      return;
    }
    const val = e.currentTarget.value;
    if (val.length > 0) {
      e.currentTarget.value = '';
      processInputText(val);
    }
  };

  const liveMinutes = startTime ? Math.max((Date.now() - startTime) / 60000, 1 / 60) : 0;
  const liveWpm =
    startTime && typedIndex > 0 ? Math.round(typedIndex / charsPerWord / liveMinutes) : 0;
  const liveAccuracy =
    totalKeystrokes > 0 ? Math.round((correctKeystrokes / totalKeystrokes) * 100) : 100;

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  // Group grapheme clusters into paragraphs so two-page parchment prose renders intact (including Devanagari ligatures)
  const paragraphs = useMemo<GraphemeParagraph[]>(() => {
    const result: GraphemeParagraph[] = [];
    let cursor = 0;
    newlineIndices.forEach((nlIdx) => {
      result.push({
        start: cursor,
        clusters: targetClusters.slice(cursor, nlIdx),
        breakIndex: nlIdx
      });
      cursor = nlIdx + 1;
    });
    result.push({
      start: cursor,
      clusters: targetClusters.slice(cursor),
      breakIndex: null
    });
    return result;
  }, [targetClusters, newlineIndices]);

  const originalInPair =
    pairedLetter && letter.threadRole === 'reply' ? pairedLetter : letter;
  const replyInPair =
    pairedLetter && letter.threadRole === 'original' ? pairedLetter : letter;

  const inlinePreview = composingText || partialBuffer;

  return (
    <section
      id="ll-desk"
      aria-label="Letter typing desk"
      className={`relative rounded-xl border paper-texture overflow-x-clip scroll-mt-4 transition-colors duration-300 ${theme.sheetClass}`}
    >
      <BlackSmokeTransition key={letter.id} triggerKey={letter.id} />
      {/* Back & Forth Correspondence Switcher when letter has a paired reply or original */}
      {pairedLetter && onOpenPairedLetter && (
        <div
          aria-label="Correspondence thread navigation"
          className={`relative z-10 grid grid-cols-1 sm:grid-cols-2 rounded-t-xl border-b divide-y sm:divide-y-0 sm:divide-x divide-black/10 dark:divide-white/10 overflow-hidden ${theme.headerBorderClass}`}
        >
          <button
            type="button"
            onClick={() => onOpenPairedLetter(originalInPair.id)}
            aria-pressed={letter.id === originalInPair.id}
            className={`px-5 py-3 text-left transition-colors cursor-pointer ${
              letter.id === originalInPair.id
                ? 'bg-black/[0.045] dark:bg-white/[0.06]'
                : 'opacity-70 hover:opacity-100 hover:bg-black/[0.025] dark:hover:bg-white/[0.03]'
            }`}
          >
            <div className="flex items-center justify-between gap-2 text-[11px] font-ui uppercase tracking-wider text-[#6E655B] dark:text-[#9E9387]">
              <span>{ui.partOneOriginal}</span>
              <span>{originalInPair.year}</span>
            </div>
            <p className={`font-editorial text-lg font-semibold truncate mt-0.5 ${theme.titleClass}`}>
              {originalInPair.title}
            </p>
            <p className="text-xs font-ui text-[#6E655B] dark:text-[#9E9387] truncate">
              {originalInPair.author} · {originalInPair.recipient}
            </p>
          </button>

          <button
            type="button"
            onClick={() => onOpenPairedLetter(replyInPair.id)}
            aria-pressed={letter.id === replyInPair.id}
            className={`px-5 py-3 text-left transition-colors cursor-pointer ${
              letter.id === replyInPair.id
                ? 'bg-black/[0.045] dark:bg-white/[0.06]'
                : 'opacity-70 hover:opacity-100 hover:bg-black/[0.025] dark:hover:bg-white/[0.03]'
            }`}
          >
            <div className="flex items-center justify-between gap-2 text-[11px] font-ui uppercase tracking-wider">
              <span className="text-[#6E655B] dark:text-[#9E9387]">
                {ui.partTwoReply}
              </span>
              {replyInPair.postStatus === 'never-sent' ? (
                <span className="font-metrics font-medium tracking-[0.14em] text-[#881D2B] dark:text-[#E57380]">
                  {ui.neverSentStamp}
                </span>
              ) : (
                <span className="text-[#6E655B] dark:text-[#9E9387]">
                  {ui.delivered}
                </span>
              )}
            </div>
            <p className={`font-editorial text-lg font-semibold truncate mt-0.5 ${theme.titleClass}`}>
              {replyInPair.title}
            </p>
            <p className="text-xs font-ui text-[#6E655B] dark:text-[#9E9387] truncate">
              {replyInPair.author} · {replyInPair.recipient}
            </p>
          </button>
        </div>
      )}

      {/* Sticky quiet metrics, controls & hairline progress ribbon */}
      <div
        ref={stickyHeaderRef}
        className={`sticky top-0 z-20 backdrop-blur-md ${STICKY_BAR_BG[skin]} ${
          pairedLetter && onOpenPairedLetter ? '' : 'rounded-t-xl'
        }`}
      >
        <div
          className={`px-6 py-3.5 border-b flex flex-wrap items-center justify-between gap-4 ${theme.headerBorderClass}`}
        >
          <div className="flex flex-wrap items-center gap-4 sm:gap-5 text-xs text-[#6E655B] dark:text-[#9E9387]">
            <div>
              <span className="mr-2">{ui.pace}</span>
              <span className={`font-metrics text-sm font-medium ${theme.titleClass}`}>
                {finishedResult ? finishedResult.wpm : liveWpm} wpm
              </span>
            </div>
            <span aria-hidden="true" className="text-[#D4CBBE] dark:text-[#3A322D]">
              ·
            </span>
            <div>
              <span className="mr-2">{ui.accuracy}</span>
              <span className={`font-metrics text-sm font-medium ${theme.titleClass}`}>
                {finishedResult ? finishedResult.accuracy : liveAccuracy}%
              </span>
            </div>
            <span aria-hidden="true" className="text-[#D4CBBE] dark:text-[#3A322D]">
              ·
            </span>
            <div>
              <span className="mr-2">{ui.time}</span>
              <span className={`font-metrics text-sm font-medium ${theme.titleClass}`}>
                {formatTime(elapsedSec)}
              </span>
            </div>
            {hasTwoPages && (
              <>
                <span aria-hidden="true" className="text-[#D4CBBE] dark:text-[#3A322D]">
                  ·
                </span>
                <div>
                  <span className={`font-metrics text-xs font-medium ${theme.titleClass}`}>
                    {ui.page} {currentPage} {ui.of} 2
                  </span>
                </div>
              </>
            )}
            {bestResult && (
              <>
                <span aria-hidden="true" className="hidden sm:inline text-[#D4CBBE] dark:text-[#3A322D]">
                  ·
                </span>
                <div className="hidden sm:block">
                  <span className="mr-1.5">{ui.best}</span>
                  <span className={`font-metrics text-xs font-medium ${theme.accentTextClass}`}>
                    {bestResult.wpm} wpm
                  </span>
                </div>
              </>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium text-[#6E655B] dark:text-[#9E9387] hover:text-[#1C1917] dark:hover:text-[#EFE9DF] hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{ui.restart}</span>
            </button>
          </div>
        </div>

        {/* Subtle hairline progress track */}
        <div className="h-[2px] w-full bg-black/5 dark:bg-white/5 overflow-hidden">
          <div
            className={`h-full transition-all duration-150 ease-out ${theme.caretClass}`}
            style={{ width: `${(typedIndex / Math.max(1, targetClusters.length)) * 100}%` }}
          />
        </div>
      </div>

      {/* Optional keyboard / IME hint for multilingual typists */}
      {ui.imeTip && (
        <div
          className={`relative z-10 px-6 py-2 border-b text-[11px] font-ui text-[#6E655B] dark:text-[#9E9387] flex items-center justify-between gap-3 ${theme.headerBorderClass}`}
        >
          <span>{ui.imeTip}</span>
          {inlinePreview && (
            <span className="font-editorial text-sm px-2 py-0.5 rounded bg-black/5 dark:bg-white/10 text-[#1C1917] dark:text-[#EFE9DF] shrink-0">
              {inlinePreview}
            </span>
          )}
        </div>
      )}

      {/* Manuscript typing body with bespoke stationery framing */}
      <div
        onClick={focusDesk}
        className="relative p-4 sm:p-6 cursor-text"
      >
        <div
          ref={innerFrameRef}
          className={`relative rounded-lg px-5 sm:px-8 py-6 sm:py-8 min-h-[340px] transition-colors duration-300 ${theme.innerFrameClass}`}
        >
          <textarea
            ref={inputRef}
            lang={language}
            aria-label={`Type the historical letter: ${letter.title}`}
            onKeyDown={handleKeyDown}
            onCompositionStart={handleCompositionStart}
            onCompositionUpdate={handleCompositionUpdate}
            onCompositionEnd={handleCompositionEnd}
            onInput={handleInput}
            onFocus={() => setIsFocused(true)}
            onBlur={() => {
              isComposingRef.current = false;
              setComposingText('');
              setIsFocused(false);
            }}
            autoCapitalize="off"
            autoCorrect="off"
            autoComplete="off"
            spellCheck={false}
            className="absolute top-6 left-6 opacity-0 w-px h-px text-base pointer-events-none"
          />

          <div className="max-w-2xl mx-auto pb-8">
            {/* Skin-specific SVG crests, fold lines, postmarks, or colorful floral letterhead */}
            <LetterSkinDecorations
              skin={skin}
              letter={letter}
              palette={writerPalette}
              neverSentLabel={ui.neverSentStamp}
            />

            {/* Letter archival dateline & title */}
            <div
              className={`flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b ${theme.headerBorderClass}`}
            >
              <h2 className={`font-editorial text-2xl sm:text-3xl font-semibold ${theme.titleClass}`}>
                {letter.title}
              </h2>
              <span className="font-editorial italic text-base text-[#6E655B] dark:text-[#9E9387]">
                {letter.location}, {letter.dateWritten}
              </span>
            </div>

            <div className="flex items-baseline justify-between gap-4 mt-6 mb-4">
              <p className="font-editorial italic text-xl sm:text-2xl text-[#443D36] dark:text-[#C8BEB2]">
                {letter.salutation}
              </p>
              {hasTwoPages && (
                <span className="text-[11px] font-ui tracking-wider uppercase text-[#8A7F73] dark:text-[#8E8276] shrink-0">
                  {ui.pageOne}
                </span>
              )}
            </div>

            {/* Grapheme-by-grapheme typeable two-page manuscript */}
            <div
              lang={language}
              className={`font-editorial text-[21px] sm:text-[24px] leading-[1.75] tracking-[0.004em] select-none transition-opacity duration-200 ${
                hasError ? 'error-nudge' : ''
              }`}
            >
              {paragraphs.map((para, pIdx) => {
                const isPageFoldAfter =
                  para.breakIndex !== null && para.breakIndex === pageBreakIndex;

                const prevWasPageFold =
                  pIdx > 0 && paragraphs[pIdx - 1]?.breakIndex === pageBreakIndex;

                return (
                  <React.Fragment key={pIdx}>
                    <p className={pIdx > 0 && !prevWasPageFold ? 'mt-4' : ''}>
                      {para.clusters.map((cluster, localIdx) => {
                        const globalIndex = para.start + localIdx;
                        const isTyped = globalIndex < typedIndex;
                        const isCurrent = globalIndex === typedIndex;
                        const isFirst = globalIndex === 0;

                        let charClass = `${theme.untypedInkClass} transition-colors duration-100`;
                        if (isTyped) {
                          charClass = `${theme.typedInkClass} font-medium`;
                        } else if (isCurrent) {
                          charClass = hasError
                            ? 'bg-[#881D2B]/18 text-[#881D2B] dark:text-[#F87171] rounded-[2px]'
                            : isFocused
                              ? `bg-black/5 dark:bg-white/10 ${theme.titleClass} rounded-[2px]`
                              : 'text-[#6E655B] dark:text-[#9E9387]';
                        }

                        return (
                          <span
                            key={globalIndex}
                            ref={isCurrent ? activeCharRef : undefined}
                            className={`relative ${charClass} ${
                              isCurrent && cluster === ' ' ? 'inline-block min-w-[0.28em]' : ''
                            } ${
                              isFirst ? 'text-[28px] sm:text-[32px] font-semibold' : ''
                            }`}
                          >
                            {isCurrent && isFocused && !finishedResult && (
                              <span
                                aria-hidden="true"
                                className={`ink-caret absolute left-0 bottom-[2px] w-full h-[2px] ${theme.caretClass}`}
                              />
                            )}
                            {cluster}
                          </span>
                        );
                      })}

                      {/* Interactive paragraph-turn marker (accepts Enter or Space) */}
                      {para.breakIndex !== null && (() => {
                        const brIdx = para.breakIndex;
                        const isBreakTyped = brIdx < typedIndex;
                        const isBreakCurrent = brIdx === typedIndex;
                        return (
                          <span
                            ref={isBreakCurrent ? activeCharRef : undefined}
                            title="Enter / Space"
                            className={`relative inline-flex items-center ml-1.5 px-1 rounded text-sm font-ui align-middle transition-colors ${
                              isBreakTyped
                                ? 'opacity-25'
                                : isBreakCurrent
                                  ? hasError
                                    ? 'bg-[#881D2B]/18 text-[#881D2B] dark:text-[#F87171]'
                                    : `${theme.accentTextClass} bg-black/5 dark:bg-white/10 font-medium`
                                  : 'text-[#9A8E80] dark:text-[#6D6257] opacity-60'
                            }`}
                          >
                            {isBreakCurrent && isFocused && !finishedResult && (
                              <span
                                aria-hidden="true"
                                className={`ink-caret absolute left-0 bottom-[1px] w-full h-[2px] ${theme.caretClass}`}
                              />
                            )}
                            ↵
                          </span>
                        );
                      })()}
                    </p>

                    {/* Tactile stationary leaf fold divider between Page I and Page II */}
                    {isPageFoldAfter && (
                      <div
                        className={`my-7 flex items-center gap-4 border-t border-b py-2.5 ${theme.headerBorderClass}`}
                      >
                        <div className="h-px flex-1 bg-current opacity-15" />
                        <span className="text-[11px] font-ui tracking-[0.16em] uppercase text-[#7C7165] dark:text-[#9E9387]">
                          {ui.pageTwoDivider}
                        </span>
                        <div className="h-px flex-1 bg-current opacity-15" />
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>

            {/* Closing & signature */}
            <div
              className={`mt-7 text-right font-editorial transition-opacity duration-500 ${
                typedIndex > targetClusters.length * 0.85 ? 'opacity-100' : 'opacity-45'
              }`}
            >
              <p className="italic text-lg text-[#6E655B] dark:text-[#9E9387]">{letter.closing}</p>
              <p className={`text-2xl font-semibold mt-1 ${theme.titleClass}`}>
                {letter.signature}
              </p>
            </div>

            {/* Focus prompt if user has not clicked in yet */}
            {!isFocused && !finishedResult && (
              <div
                className={`mt-6 pt-4 border-t flex items-center justify-between gap-4 ${theme.headerBorderClass}`}
              >
                <p className="text-xs font-ui text-[#6E655B] dark:text-[#9E9387]">
                  {typedIndex === 0 ? ui.startPrompt : ui.resumePrompt}
                </p>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    focusDesk();
                  }}
                  className={`px-4 py-2 rounded-md text-xs font-medium text-white transition-colors cursor-pointer whitespace-nowrap shrink-0 ${theme.accentBgClass}`}
                >
                  {typedIndex === 0 ? ui.startTyping : ui.resumeTyping}
                </button>
              </div>
            )}
          </div>

          {/* Completion Wax Seal Summary */}
          {finishedResult && (
            <div
              className={`mt-8 pt-6 border-t max-w-2xl mx-auto ${theme.headerBorderClass}`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="flex items-start gap-4">
                  <div
                    aria-hidden="true"
                    className={`w-12 h-12 rounded-full text-amber-50 flex items-center justify-center shrink-0 shadow-sm ring-4 ring-black/5 ${theme.accentBgClass}`}
                  >
                    <Check className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className={`font-editorial text-2xl font-semibold ${theme.titleClass}`}>
                      {ui.correspondenceSealed}
                    </h3>
                    <p className="text-xs font-ui text-[#6E655B] dark:text-[#9E9387] mt-1">
                      {ui.transcribedAt}{' '}
                      <span className={`font-metrics font-medium ${theme.titleClass}`}>
                        {finishedResult.wpm} wpm
                      </span>{' '}
                      ·{' '}
                      <span className={`font-metrics font-medium ${theme.titleClass}`}>
                        {finishedResult.accuracy}% {ui.accuracyWord}
                      </span>{' '}
                      ·{' '}
                      <span className={`font-metrics font-medium ${theme.titleClass}`}>
                        {formatTime(finishedResult.durationSec)}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRestart();
                    }}
                    className="px-4 py-2 rounded-md text-xs font-medium border border-[#D4CBBE] dark:border-[#3A322D] text-[#1C1917] dark:text-[#EFE9DF] hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {ui.typeAgain}
                  </button>
                  {pairedLetter && onOpenPairedLetter && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenPairedLetter(pairedLetter.id);
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-xs font-medium border border-[#881D2B]/40 dark:border-[#E57380]/40 text-[#881D2B] dark:text-[#E57380] hover:bg-[#881D2B]/5 dark:hover:bg-[#E57380]/10 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {letter.threadRole === 'reply' && <ArrowLeft className="w-3.5 h-3.5" />}
                      <span>
                        {letter.threadRole === 'original'
                          ? pairedLetter.postStatus === 'never-sent'
                            ? ui.readUnsentReply
                            : ui.readReply
                          : ui.readOriginal}
                      </span>
                      {letter.threadRole === 'original' && <ArrowRight className="w-3.5 h-3.5" />}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onNextLetter();
                    }}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-xs font-medium text-white transition-colors cursor-pointer whitespace-nowrap shrink-0 ${theme.accentBgClass}`}
                  >
                    <span>{ui.nextLetter}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Quiet provenance footer inside desk */}
      <div
        className={`relative z-10 px-6 sm:px-10 py-4 border-t rounded-b-xl ${theme.headerBorderClass} ${theme.footerBgClass}`}
      >
        <p className="text-xs text-[#6E655B] dark:text-[#9E9387] leading-relaxed">
          <span className={`font-medium ${theme.titleClass}`}>{ui.archivalNote}</span>{' '}
          {letter.provenance}
        </p>
      </div>
    </section>
  );
};
