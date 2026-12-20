import React, { useState } from 'react';
import type { EraFilter, HistoricalLetter } from '../data/letters';
import { UI_TRANSLATIONS, type UiStrings } from '../data/translations';
import type { TypingSessionResult } from './TypingLetterSheet';

interface LetterArchiveSectionProps {
  letters: HistoricalLetter[];
  activeLetterId: string;
  resultsMap: Record<string, TypingSessionResult>;
  ui?: UiStrings;
  onSelectLetter: (letterId: string) => void;
}

export const LetterArchiveSection: React.FC<LetterArchiveSectionProps> = ({
  letters,
  activeLetterId,
  resultsMap,
  ui = UI_TRANSLATIONS.en,
  onSelectLetter
}) => {
  const [eraFilter, setEraFilter] = useState<EraFilter>('all');

  const filteredLetters =
    eraFilter === 'all'
      ? letters
      : eraFilter === 'exchanges'
        ? letters
            .filter((l) => Boolean(l.pairedLetterId))
            .sort((a, b) => {
              const tA = a.threadId ?? a.id;
              const tB = b.threadId ?? b.id;
              if (tA !== tB) return tA.localeCompare(tB);
              return a.threadRole === 'original' ? -1 : 1;
            })
        : eraFilter === 'victorian-gilded' ||
            eraFilter === 'medieval' ||
            eraFilter === 'american-frontier' ||
            eraFilter === 'clans-tudor' ||
            eraFilter === 'portuguese-1765' ||
            eraFilter === 'greek-eras' ||
            eraFilter === 'diplomatic' ||
            eraFilter === 'death-row' ||
            eraFilter === 'indian-cinema' ||
            eraFilter === 'japanese' ||
            eraFilter === 'black-heritage' ||
            eraFilter === 'behind-bars'
          ? letters.filter((l) => l.collection === eraFilter)
          : letters.filter((l) => l.era === eraFilter);

  const eraTabs: { id: EraFilter; label: string }[] = [
    { id: 'all', label: 'All Eras' },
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
    { id: '18th', label: '18th Century' },
    { id: '19th', label: '19th Century' },
    { id: '20th', label: 'Early 20th' }
  ];

  return (
    <section id="ll-archive" className="pt-14 pb-12 border-t border-[#E4DDD0] dark:border-[#2E2824] scroll-mt-4">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <p className="text-xs font-ui text-[#6E655B] dark:text-[#9E9387] tracking-wide">
            {ui.archiveKicker}
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1C1917] dark:text-[#EFE9DF] mt-1">
            {ui.archiveTitle}
          </h2>
        </div>

        {/* Interactive Era Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter letters by era"
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#EFE9DF] dark:bg-[#1D1917] self-start md:self-auto"
        >
          {eraTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={eraFilter === tab.id}
              onClick={() => setEraFilter(tab.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                eraFilter === tab.id
                  ? 'bg-[#FFFDF9] dark:bg-[#2A2420] text-[#1C1917] dark:text-[#EFE9DF] shadow-xs'
                  : 'text-[#6E655B] dark:text-[#9E9387] hover:text-[#1C1917] dark:hover:text-[#EFE9DF]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* 3-Column Archival Catalogue Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {filteredLetters.map((item) => {
          const isCurrent = item.id === activeLetterId;
          const record = resultsMap[item.id];
          const excerptLen = /[\u4e00-\u9fff\u3040-\u30ff]/.test(item.body) ? 58 : 112;
          const excerpt = Array.from(item.body).slice(0, excerptLen).join('').trim() + '...';

          return (
            <article
              key={item.id}
              className={`group rounded-xl border transition-colors overflow-hidden flex flex-col bg-[#FFFDF9] dark:bg-[#191614] ${
                isCurrent
                  ? 'border-[#881D2B] dark:border-[#C43B4D]'
                  : 'border-[#E4DDD0] dark:border-[#2E2824] hover:border-[#C2B7A7] dark:hover:border-[#4A4039]'
              }`}
            >
              <button
                type="button"
                onClick={() => onSelectLetter(item.id)}
                className="text-left flex flex-col h-full cursor-pointer"
              >
                <div className="w-full aspect-[16/9] overflow-hidden bg-[#221E1B]">
                  <img
                    src={item.sceneImage}
                    alt={item.sceneAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>

                <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                  <div>
                    <div className="text-xs font-ui text-[#6E655B] dark:text-[#9E9387] flex flex-wrap items-center gap-1.5">
                      <span>{item.eraLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.location}</span>
                      {item.threadRole && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-medium text-[#4E463E] dark:text-[#C8BEB2]">
                            {item.threadRole === 'original' ? ui.partOneOriginal : ui.partTwoReply}
                          </span>
                        </>
                      )}
                      {item.postStatus === 'never-sent' && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-metrics font-medium tracking-[0.1em] text-[#881D2B] dark:text-[#E57380]">
                            {ui.neverSentStamp}
                          </span>
                        </>
                      )}
                      {record && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#881D2B] dark:text-[#E57380] font-medium">
                            {ui.sealed} ({record.wpm} wpm)
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className="font-editorial text-2xl font-semibold text-[#1C1917] dark:text-[#EFE9DF] mt-1.5">
                      {item.title}
                    </h3>
                    <p className="text-xs font-ui text-[#4E463E] dark:text-[#B8ADA0] mt-0.5">
                      {item.author} · {item.recipient}
                    </p>

                    <p className="font-editorial italic text-base text-[#6E655B] dark:text-[#9E9387] mt-3 leading-relaxed">
                      “{excerpt}”
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#EFE9DF] dark:border-[#26201D] flex items-center justify-between text-xs font-medium">
                    <span className="text-[#6E655B] dark:text-[#9E9387]">{item.musicTitle}</span>
                    <span className="text-[#881D2B] dark:text-[#E57380] group-hover:underline whitespace-nowrap shrink-0">
                      {isCurrent ? ui.onDesk : ui.openLetter}
                    </span>
                  </div>
                </div>
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
};
