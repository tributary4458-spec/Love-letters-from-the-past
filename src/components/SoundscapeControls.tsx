import React, { useEffect, useState } from 'react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Moon,
  Sun,
  Feather,
  Keyboard,
  Music,
  SkipForward
} from 'lucide-react';
import type { HistoricalLetter } from '../data/letters';
import {
  ambientEngine,
  SCORE_VOICE_OPTIONS,
  type KeystrokeSoundStyle,
  type MusicTransitionState,
  type ScoreVoiceOverride
} from '../audio/ambientEngine';

interface SoundscapeControlsProps {
  letter: HistoricalLetter;
  isMusicPlaying: boolean;
  volume: number;
  soundStyle: KeystrokeSoundStyle;
  isDark: boolean;
  onToggleMusic: () => void;
  onVolumeChange: (val: number) => void;
  onSoundStyleChange: (style: KeystrokeSoundStyle) => void;
  onToggleTheme: () => void;
}

export const SoundscapeControls: React.FC<SoundscapeControlsProps> = ({
  letter,
  isMusicPlaying,
  volume,
  soundStyle,
  isDark,
  onToggleMusic,
  onVolumeChange,
  onSoundStyleChange,
  onToggleTheme
}) => {
  const [transitionState, setTransitionState] = useState<MusicTransitionState>(() =>
    ambientEngine.getTransitionState()
  );

  useEffect(() => {
    return ambientEngine.subscribe(setTransitionState);
  }, []);

  const romanNumerals = ['I', 'II', 'III'] as const;

  return (
    <div className="rounded-xl border border-[#E4DDD0] dark:border-[#2E2824] bg-[#F3EEE4]/70 dark:bg-[#1D1917] px-5 py-4 flex flex-col gap-3.5 transition-colors duration-200">
      {/* Row 1: Ambient Historical Score */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0">
          <button
            type="button"
            onClick={onToggleMusic}
            aria-label={isMusicPlaying ? 'Pause ambient score' : 'Play ambient score'}
            className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
              isMusicPlaying
                ? 'bg-[#881D2B] text-white hover:bg-[#701622]'
                : 'bg-[#FFFDF9] dark:bg-[#26201D] text-[#1C1917] dark:text-[#EFE9DF] border border-[#D4CBBE] dark:border-[#3A322D] hover:border-[#881D2B]'
            }`}
          >
            {isMusicPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
          </button>
          <div className="min-w-0">
            <p className="font-editorial text-lg font-semibold text-[#1C1917] dark:text-[#EFE9DF] truncate">
              {letter.musicTitle}
            </p>
            <p className="text-xs font-ui text-[#6E655B] dark:text-[#9E9387] truncate">
              {isMusicPlaying
                ? transitionState.movementLabel
                : letter.musicSubtitle}
            </p>
          </div>
        </div>

        {/* Volume Slider */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onVolumeChange(volume === 0 ? 0.45 : 0)}
            aria-label={volume === 0 ? 'Unmute audio' : 'Mute audio'}
            className="p-1.5 text-[#6E655B] dark:text-[#9E9387] hover:text-[#1C1917] dark:hover:text-[#EFE9DF] cursor-pointer"
          >
            {volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={volume}
            onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
            aria-label="Ambient score volume"
            className="w-20 accent-[#881D2B] cursor-pointer"
          />
        </div>
      </div>

      {/* Musical Movement Selector & Score Instrument Voice Lineup */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-0.5">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-[11px] font-ui text-[#6E655B] dark:text-[#9E9387] whitespace-nowrap">
            Movement
          </span>
          <div className="inline-flex items-center gap-1 p-0.5 rounded-md bg-[#EAE3D7] dark:bg-[#141110]">
            {romanNumerals.map((num, idx) => {
              const isActive = transitionState.movementIndex === idx;
              return (
                <button
                  key={num}
                  type="button"
                  onClick={() => ambientEngine.setMovement(idx)}
                  title={`Transition to Movement ${num}`}
                  className={`px-2 py-0.5 rounded text-[11px] font-editorial font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#FFFDF9] dark:bg-[#2A2420] text-[#881D2B] dark:text-amber-300 shadow-xs'
                      : 'text-[#6E655B] dark:text-[#9E9387] hover:text-[#1C1917] dark:hover:text-[#EFE9DF]'
                  }`}
                >
                  {num}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <label className="inline-flex items-center gap-1.5 text-[11px] font-ui text-[#6E655B] dark:text-[#9E9387]">
            <Music className="w-3 h-3 shrink-0" />
            <span className="sr-only">Score instrument lineup</span>
            <select
              aria-label="Score instrument lineup"
              value={transitionState.scoreVoice}
              onChange={(e) =>
                ambientEngine.setScoreVoice(e.target.value as ScoreVoiceOverride)
              }
              className="px-2 py-1 rounded-md border border-[#D4CBBE] dark:border-[#3A322D] bg-[#FFFDF9] dark:bg-[#241F1C] text-[11px] font-ui font-medium text-[#1C1917] dark:text-[#EFE9DF] focus:outline-none focus:border-[#881D2B] cursor-pointer"
            >
              {SCORE_VOICE_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            onClick={() => {
              if (!isMusicPlaying) {
                onToggleMusic();
              } else {
                ambientEngine.nextMovement();
              }
            }}
            className="inline-flex items-center gap-1.5 text-[11px] font-ui font-medium text-[#6E655B] dark:text-[#9E9387] hover:text-[#881D2B] dark:hover:text-amber-300 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <SkipForward className="w-3 h-3" />
            <span>{isMusicPlaying ? 'Transition Phrase' : 'Begin Score'}</span>
          </button>
        </div>
      </div>

      {/* Hairline divider */}
      <div className="border-t border-[#E4DDD0] dark:border-[#2E2824]" />

      {/* Row 2: Keystroke Sound & Reading Ambience */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 p-1 rounded-lg bg-[#EAE3D7] dark:bg-[#141110]">
          <button
            type="button"
            onClick={() => onSoundStyleChange('quill')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              soundStyle === 'quill'
                ? 'bg-[#FFFDF9] dark:bg-[#2A2420] text-[#1C1917] dark:text-[#EFE9DF] shadow-xs'
                : 'text-[#6E655B] dark:text-[#9E9387] hover:text-[#1C1917] dark:hover:text-[#EFE9DF]'
            }`}
          >
            <Feather className="w-3 h-3" />
            <span>Quill</span>
          </button>
          <button
            type="button"
            onClick={() => onSoundStyleChange('typewriter')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              soundStyle === 'typewriter'
                ? 'bg-[#FFFDF9] dark:bg-[#2A2420] text-[#1C1917] dark:text-[#EFE9DF] shadow-xs'
                : 'text-[#6E655B] dark:text-[#9E9387] hover:text-[#1C1917] dark:hover:text-[#EFE9DF]'
            }`}
          >
            <Keyboard className="w-3 h-3" />
            <span>Keys</span>
          </button>
          <button
            type="button"
            onClick={() => onSoundStyleChange('silent')}
            className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              soundStyle === 'silent'
                ? 'bg-[#FFFDF9] dark:bg-[#2A2420] text-[#1C1917] dark:text-[#EFE9DF] shadow-xs'
                : 'text-[#6E655B] dark:text-[#9E9387] hover:text-[#1C1917] dark:hover:text-[#EFE9DF]'
            }`}
          >
            Silent
          </button>
        </div>

        <button
          type="button"
          onClick={onToggleTheme}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#D4CBBE] dark:border-[#3A322D] bg-[#FFFDF9] dark:bg-[#241F1C] text-xs font-medium text-[#1C1917] dark:text-[#EFE9DF] hover:border-[#881D2B] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          {isDark ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5" />}
          <span>{isDark ? 'Daylight Paper' : 'Candlelit Study'}</span>
        </button>
      </div>
    </div>
  );
};
