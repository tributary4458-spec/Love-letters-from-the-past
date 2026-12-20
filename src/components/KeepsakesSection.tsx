import React from 'react';
import type { HistoricalLetter } from '../data/letters';
import type { TypingSessionResult } from './TypingLetterSheet';

interface KeepsakesSectionProps {
  letters: HistoricalLetter[];
  resultsMap: Record<string, TypingSessionResult>;
  onSelectLetter: (letterId: string) => void;
  onResetProgress: () => void;
}

export const KeepsakesSection: React.FC<KeepsakesSectionProps> = ({
  letters,
  resultsMap,
  onSelectLetter,
  onResetProgress
}) => {
  const completedList = Object.values(resultsMap);
  const completedCount = completedList.length;

  const bestWpm =
    completedCount > 0 ? Math.max(...completedList.map((r) => r.wpm)) : 0;
  const avgAccuracy =
    completedCount > 0
      ? Math.round(
          completedList.reduce((acc, item) => acc + item.accuracy, 0) / completedCount
        )
      : 0;

  return (
    <div className="space-y-12">
      {/* Personal Keepsakes Log */}
      <section
        id="ll-keepsakes"
        className="pt-12 pb-10 border-t border-[#E4DDD0] dark:border-[#2E2824] scroll-mt-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-ui text-[#6E655B] dark:text-[#9E9387] tracking-wide">
              Saved Locally in Your Study
            </p>
            <h2 className="font-editorial text-3xl font-semibold text-[#1C1917] dark:text-[#EFE9DF] mt-1">
              Personal Keepsakes
            </h2>
          </div>

          {completedCount > 0 && (
            <button
              type="button"
              onClick={onResetProgress}
              className="text-xs font-ui text-[#6E655B] dark:text-[#9E9387] hover:text-[#881D2B] dark:hover:text-[#E57380] transition-colors cursor-pointer self-start sm:self-auto"
            >
              Clear Keepsake Log
            </button>
          )}
        </div>

        {/* Summary Metrics Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pb-8 border-b border-[#EFE9DF] dark:border-[#26201D]">
          <div>
            <p className="text-xs font-ui text-[#6E655B] dark:text-[#9E9387]">
              Letters Transcribed
            </p>
            <p className="font-metrics text-2xl font-medium text-[#1C1917] dark:text-[#EFE9DF] mt-1">
              {completedCount} / {letters.length}
            </p>
          </div>
          <div>
            <p className="text-xs font-ui text-[#6E655B] dark:text-[#9E9387]">
              Peak Transcription Pace
            </p>
            <p className="font-metrics text-2xl font-medium text-[#1C1917] dark:text-[#EFE9DF] mt-1">
              {bestWpm > 0 ? `${bestWpm} wpm` : '—'}
            </p>
          </div>
          <div>
            <p className="text-xs font-ui text-[#6E655B] dark:text-[#9E9387]">
              Mean Accuracy
            </p>
            <p className="font-metrics text-2xl font-medium text-[#1C1917] dark:text-[#EFE9DF] mt-1">
              {avgAccuracy > 0 ? `${avgAccuracy}%` : '—'}
            </p>
          </div>
        </div>

        {/* Sealed Correspondence List */}
        {completedCount === 0 ? (
          <p className="pt-6 font-editorial italic text-lg text-[#6E655B] dark:text-[#9E9387]">
            Complete any correspondence above to stamp your first wax seal and record your pace here.
          </p>
        ) : (
          <div className="divide-y divide-[#EFE9DF] dark:divide-[#26201D]">
            {letters
              .filter((l) => resultsMap[l.id])
              .map((l) => {
                const res = resultsMap[l.id];
                return (
                  <div
                    key={l.id}
                    className="py-4 flex flex-wrap items-center justify-between gap-4"
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => onSelectLetter(l.id)}
                        className="font-editorial text-xl font-semibold text-[#1C1917] dark:text-[#EFE9DF] hover:text-[#881D2B] dark:hover:text-[#E57380] transition-colors cursor-pointer text-left"
                      >
                        {l.title}
                      </button>
                      <p className="text-xs font-ui text-[#6E655B] dark:text-[#9E9387] mt-0.5">
                        {l.author} to {l.recipient} · {l.year}
                      </p>
                    </div>
                    <div className="flex items-center gap-5 font-metrics text-sm text-[#1C1917] dark:text-[#EFE9DF]">
                      <span>{res.wpm} wpm</span>
                      <span className="text-[#6E655B] dark:text-[#9E9387]">{res.accuracy}%</span>
                    </div>
                  </div>
                );
              })}
          </div>
        )}
      </section>

      {/* About Section */}
      <section
        id="ll-about"
        className="pt-12 pb-16 border-t border-[#E4DDD0] dark:border-[#2E2824] scroll-mt-4"
      >
        <div className="max-w-2xl">
          <p className="text-xs font-ui text-[#6E655B] dark:text-[#9E9387] tracking-wide">
            typingdrills.net · Special Collection
          </p>
          <h2 className="font-editorial text-3xl font-semibold text-[#1C1917] dark:text-[#EFE9DF] mt-1">
            About Love Letters from the Past
          </h2>
          <p className="mt-4 text-base text-[#443D36] dark:text-[#C8BEB2] leading-relaxed">
            Love Letters from the Past is a quiet corner of typingdrills.net designed for unhurried
            practice. Rather than racing through sterile word lists, you transcribe real historical
            correspondence from poets, composers, philosophers, and artists while their rooms,
            gardens, and streetscapes awaken beside the page.
          </p>
          <p className="mt-3 text-base text-[#443D36] dark:text-[#C8BEB2] leading-relaxed">
            Every period score is synthesized live in your browser, pairing gentle chamber strings,
            fortepiano, harpsichord, or classical guitar with soft rain, hearth warmth, and optional
            quill keystrokes.
          </p>
        </div>
      </section>
    </div>
  );
};
