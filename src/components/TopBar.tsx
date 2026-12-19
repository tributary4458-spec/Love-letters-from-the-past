import React from 'react';

interface TopBarProps {
  activeSection: 'practice' | 'archive' | 'keepsakes' | 'about';
  nextLetterLabel?: string;
  onNavigate: (section: 'practice' | 'archive' | 'keepsakes' | 'about') => void;
  onNextLetter: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeSection,
  nextLetterLabel = 'Next Letter',
  onNavigate,
  onNextLetter
}) => {
  const navItems: { id: 'practice' | 'archive' | 'keepsakes' | 'about'; label: string }[] = [
    { id: 'practice', label: 'Practice' },
    { id: 'archive', label: 'Archive' },
    { id: 'keepsakes', label: 'Keepsakes' },
    { id: 'about', label: 'About' }
  ];

  return (
    <header className="border-b border-[#E4DDD0] dark:border-[#2E2824] bg-[#FBF9F5] dark:bg-[#131110] transition-colors duration-200">
      <div className="max-w-[1280px] mx-auto px-6 py-4 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#ll-practice"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('practice');
          }}
          className="font-editorial text-2xl font-semibold tracking-tight text-[#1C1917] dark:text-[#EFE9DF] whitespace-nowrap shrink-0"
        >
          typingdrills.net
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#ll-${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                className={`text-sm font-ui transition-colors whitespace-nowrap shrink-0 border-b pb-0.5 ${
                  isActive
                    ? 'text-[#1C1917] dark:text-[#EFE9DF] border-[#881D2B] dark:border-[#C43B4D] font-medium'
                    : 'text-[#6E655B] dark:text-[#9E9387] border-transparent hover:text-[#1C1917] dark:hover:text-[#EFE9DF]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onNextLetter}
            className="px-4 py-2 rounded-md text-xs font-medium bg-[#881D2B] hover:bg-[#701622] dark:bg-[#A62839] dark:hover:bg-[#8E202F] text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {nextLetterLabel}
          </button>
        </div>
      </div>
    </header>
  );
};
