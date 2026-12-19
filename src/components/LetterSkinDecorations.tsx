import React from 'react';
import type { HistoricalLetter } from '../data/letters';
import type { ResolvedSkin, WriterPalette } from '../data/skins';

interface LetterSkinDecorationsProps {
  skin: ResolvedSkin;
  letter: HistoricalLetter;
  palette: WriterPalette;
  neverSentLabel?: string;
}

const NeverSentStamp: React.FC<{ letter: HistoricalLetter; label: string }> = ({
  letter,
  label
}) => {
  if (letter.postStatus !== 'never-sent') return null;
  return (
    <div
      aria-label={`Stamped ${label}`}
      className="relative z-10 mb-4 flex flex-wrap items-center justify-between gap-3"
    >
      <div className="inline-flex flex-col items-center px-3 py-1 border-2 border-[#881D2B]/75 dark:border-[#E57380]/75 rounded-[2px] -rotate-2 select-none">
        <span className="font-metrics text-[11px] font-medium tracking-[0.22em] uppercase text-[#881D2B] dark:text-[#E57380]">
          {label}
        </span>
      </div>
      {letter.postStatusNote && (
        <span className="font-editorial italic text-xs text-[#7D2934] dark:text-[#E28A95]">
          {letter.postStatusNote}
        </span>
      )}
    </div>
  );
};

export const LetterSkinDecorations: React.FC<LetterSkinDecorationsProps> = ({
  skin,
  letter,
  palette,
  neverSentLabel = 'NEVER SENT'
}) => {
  if (skin === 'notebook') {
    return (
      <>
        {/* Subtle ruled horizontal paper lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-lg opacity-45 dark:opacity-20"
          style={{
            backgroundImage:
              'repeating-linear-gradient(to bottom, transparent, transparent 39px, rgba(148, 163, 184, 0.28) 39px, rgba(148, 163, 184, 0.28) 40px)'
          }}
        />
        {/* Vertical notebook margin rule */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-3 sm:left-4 w-[1px] bg-rose-400/35 dark:bg-rose-400/20"
        />
        <div className="relative flex items-center justify-between gap-3 mb-4 text-xs font-metrics text-[#6E655B] dark:text-[#9E9387]">
          <span>{palette.stampText}</span>
          <span>Ruled Sheet</span>
        </div>
        <NeverSentStamp letter={letter} label={neverSentLabel} />
      </>
    );
  }

  if (skin === 'regal') {
    return (
      <>
        <svg
          aria-hidden="true"
          viewBox="0 0 64 64"
          className="pointer-events-none absolute top-3 left-3 w-10 h-10 text-[#B89242]/65 dark:text-[#C5A059]/45"
          fill="none"
        >
          <path
            d="M4 36V12C4 7.58 7.58 4 12 4H36"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <path
            d="M10 26V14C10 11.79 11.79 10 14 10H26"
            stroke="currentColor"
            strokeWidth="0.9"
          />
          <circle cx="14" cy="14" r="1.75" fill="currentColor" />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 64 64"
          className="pointer-events-none absolute top-3 right-3 w-10 h-10 text-[#B89242]/65 dark:text-[#C5A059]/45 rotate-90"
          fill="none"
        >
          <path
            d="M4 36V12C4 7.58 7.58 4 12 4H36"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <path
            d="M10 26V14C10 11.79 11.79 10 14 10H26"
            stroke="currentColor"
            strokeWidth="0.9"
          />
          <circle cx="14" cy="14" r="1.75" fill="currentColor" />
        </svg>

        <div className="flex items-center justify-center gap-3 mb-4 text-[#A47C2D] dark:text-[#C8A152]">
          <span className="h-[1px] w-14 bg-current opacity-40" />
          <svg
            aria-hidden="true"
            width="28"
            height="18"
            viewBox="0 0 36 22"
            fill="none"
            className="opacity-85"
          >
            <path
              d="M18 2L21 9L28 6L24 14H12L8 6L15 9L18 2Z"
              stroke="currentColor"
              strokeWidth="1.2"
              fill="currentColor"
              fillOpacity="0.16"
            />
            <path d="M10 18H26" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
          <span className="h-[1px] w-14 bg-current opacity-40" />
        </div>
        <NeverSentStamp letter={letter} label={neverSentLabel} />
      </>
    );
  }

  if (skin === 'indian-heritage') {
    return (
      <>
        {/* Mughal scalloped arch corner filigree */}
        <svg
          aria-hidden="true"
          viewBox="0 0 64 64"
          className="pointer-events-none absolute top-3 left-3 w-11 h-11 text-[#B45309]/65 dark:text-[#F59E0B]/45"
          fill="none"
        >
          <path
            d="M4 42C4 30 10 24 16 18C22 12 28 4 42 4"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <path
            d="M10 34C10 25 14 20 19 16C24 12 29 10 34 10"
            stroke="currentColor"
            strokeWidth="0.85"
          />
          <circle cx="12" cy="12" r="2.2" fill="#BE123C" fillOpacity="0.65" />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 64 64"
          className="pointer-events-none absolute top-3 right-3 w-11 h-11 text-[#B45309]/65 dark:text-[#F59E0B]/45 rotate-90"
          fill="none"
        >
          <path
            d="M4 42C4 30 10 24 16 18C22 12 28 4 42 4"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <path
            d="M10 34C10 25 14 20 19 16C24 12 29 10 34 10"
            stroke="currentColor"
            strokeWidth="0.85"
          />
          <circle cx="12" cy="12" r="2.2" fill="#BE123C" fillOpacity="0.65" />
        </svg>

        {/* Saffron-to-Crimson heritage ribbon & Lotus crest */}
        <div
          aria-hidden="true"
          className="h-1 w-full rounded-full mb-4 opacity-80"
          style={{
            background: 'linear-gradient(90deg, #B45309, #BE123C, #D97706)'
          }}
        />
        <div className="flex items-center justify-center gap-3 mb-4 text-[#9F1239] dark:text-[#F59E0B]">
          <span className="h-[1px] w-16 bg-gradient-to-r from-transparent to-current opacity-50" />
          <svg
            aria-hidden="true"
            width="34"
            height="22"
            viewBox="0 0 36 24"
            fill="none"
            className="opacity-90"
          >
            {/* Central lotus petals */}
            <path
              d="M18 3C15.5 8 15.5 13 18 17C20.5 13 20.5 8 18 3Z"
              fill="#BE123C"
              fillOpacity="0.22"
              stroke="currentColor"
              strokeWidth="1.15"
            />
            <path
              d="M18 17C13 15 10 11 11 6C14 8 16.5 12 18 17Z"
              fill="#D97706"
              fillOpacity="0.22"
              stroke="currentColor"
              strokeWidth="1.1"
            />
            <path
              d="M18 17C23 15 26 11 25 6C22 8 19.5 12 18 17Z"
              fill="#D97706"
              fillOpacity="0.22"
              stroke="currentColor"
              strokeWidth="1.1"
            />
            <path d="M8 20H28" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
          </svg>
          <span className="h-[1px] w-16 bg-gradient-to-l from-transparent to-current opacity-50" />
        </div>
        <NeverSentStamp letter={letter} label={neverSentLabel} />
      </>
    );
  }

  if (skin === 'wartorn') {
    return (
      <>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-xl shadow-[inset_0_0_52px_rgba(110,78,42,0.18)] dark:shadow-[inset_0_0_60px_rgba(0,0,0,0.45)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 h-[1px] bg-gradient-to-r from-transparent via-[#9E8869]/35 dark:via-[#6E5C47]/30 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 w-[1px] bg-gradient-to-b from-transparent via-[#9E8869]/25 dark:via-[#6E5C47]/20 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-[#8F6F47]/18 to-transparent rounded-tr-xl"
        />
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          {letter.postStatus === 'never-sent' ? (
            <div className="inline-flex flex-col items-center px-3 py-1 border-2 border-[#881D2B]/80 dark:border-[#E57380]/80 rounded-[2px] -rotate-2 select-none">
              <span className="font-metrics text-[11px] font-medium tracking-[0.22em] uppercase text-[#881D2B] dark:text-[#E57380]">
                {neverSentLabel}
              </span>
            </div>
          ) : (
            <span />
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden sm:flex flex-col items-center justify-center w-fit px-3 py-1.5 border border-[#8C6D46]/45 dark:border-[#8C7659]/40 rounded-sm -rotate-2 opacity-75"
          >
            <span className="font-metrics text-[10px] tracking-[0.18em] text-[#6E5233] dark:text-[#BFA888]">
              {palette.stampText}
            </span>
            <span className="w-full h-[1px] bg-[#8C6D46]/35 my-0.5" />
            <span className="font-editorial italic text-[11px] text-[#6E5233] dark:text-[#BFA888]">
              Field Correspondence
            </span>
          </div>
        </div>
        {letter.postStatus === 'never-sent' && letter.postStatusNote && (
          <p className="font-editorial italic text-xs text-[#7D2934] dark:text-[#E28A95] mb-3">
            {letter.postStatusNote}
          </p>
        )}
      </>
    );
  }

  // Floral Colorful Letterhead tailored to each writer's palette
  return (
    <div className="mb-5">
      <div
        aria-hidden="true"
        className="h-1.5 w-full rounded-full mb-5 opacity-85"
        style={{
          background: `linear-gradient(90deg, ${palette.primary}, ${palette.floral}, ${palette.secondary})`
        }}
      />

      <div className="flex items-center justify-between gap-4 pb-3">
        <div className="flex items-center gap-3">
          <svg
            aria-hidden="true"
            width="44"
            height="32"
            viewBox="0 0 44 32"
            fill="none"
            className="shrink-0"
          >
            <path
              d="M6 26C12 19 20 14 34 12"
              stroke={palette.primary}
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M15 20C14 14 18 10 23 11C21 16 18 19 15 20Z"
              fill={palette.primary}
              fillOpacity="0.22"
              stroke={palette.primary}
              strokeWidth="1"
            />
            <path
              d="M24 16C25 10 30 7 35 9C33 14 29 16 24 16Z"
              fill={palette.secondary}
              fillOpacity="0.22"
              stroke={palette.secondary}
              strokeWidth="1"
            />
            <circle cx="34" cy="11" r="4.5" fill={palette.floral} fillOpacity="0.28" stroke={palette.floral} strokeWidth="1.1" />
            <circle cx="34" cy="11" r="1.6" fill={palette.secondary} />
            <circle cx="11" cy="22" r="3" fill={palette.floral} fillOpacity="0.2" stroke={palette.floral} strokeWidth="0.9" />
          </svg>
          <div>
            <p className="font-editorial italic text-base font-medium leading-none text-[#1C1917] dark:text-[#EFE9DF]">
              {letter.author}
            </p>
            <p className="text-[11px] font-ui text-[#6E655B] dark:text-[#9E9387] mt-1">
              {letter.location} · Private Stationery
            </p>
          </div>
        </div>

        <svg
          aria-hidden="true"
          width="36"
          height="24"
          viewBox="0 0 36 24"
          fill="none"
          className="hidden sm:block shrink-0 opacity-85"
        >
          <path
            d="M30 18C22 14 15 11 5 11"
            stroke={palette.secondary}
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <circle cx="8" cy="11" r="3.2" fill={palette.floral} fillOpacity="0.26" stroke={palette.floral} strokeWidth="1" />
          <circle cx="19" cy="12" r="2.2" fill={palette.secondary} fillOpacity="0.28" stroke={palette.secondary} strokeWidth="1" />
        </svg>
      </div>
      <NeverSentStamp letter={letter} label={neverSentLabel} />
    </div>
  );
};
