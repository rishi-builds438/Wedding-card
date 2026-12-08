import React from 'react';
import { Language } from '../data/weddingContent';

interface LanguageSwitcherProps {
  language: Language;
  onChange: (lang: Language) => void;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ language, onChange }) => {
  return (
    <div
      role="group"
      aria-label="Language selection"
      className="inline-flex items-center rounded-full bg-[#3A271B]/65 backdrop-blur-md border border-[#E7C675]/45 p-1 shadow-lg"
    >
      <button
        type="button"
        onClick={() => onChange('en')}
        className={`min-w-[36px] min-h-[36px] px-2.5 rounded-full text-xs font-display tracking-wider transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7C675] ${
          language === 'en'
            ? 'bg-[#FAF3E3] text-[#3C1814] font-bold shadow-sm'
            : 'text-[#FFF8E7]/90 hover:text-white'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => onChange('hi')}
        className={`min-w-[36px] min-h-[36px] px-2.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7C675] ${
          language === 'hi'
            ? 'bg-[#FAF3E3] text-[#3C1814] font-bold shadow-sm'
            : 'text-[#FFF8E7]/90 hover:text-white'
        }`}
      >
        हि
      </button>
    </div>
  );
};
