'use client';

import React from 'react';
import { useLanguage } from '@/lib/language-context';
import { languages, Language } from '@/lib/translations';

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="relative group">
      <button className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/80 hover:bg-white border border-[#D5A09B]/30 text-sm font-medium transition-all">
        <span>{languages.find(l => l.code === language)?.flag}</span>
        <span className="hidden sm:inline">{languages.find(l => l.code === language)?.label}</span>
        <span className="text-[#8BA272]">▼</span>
      </button>
      <div className="absolute right-0 mt-1 hidden group-hover:block bg-white rounded-xl shadow-xl border border-[#E1CBC8] py-1 z-50 min-w-[150px]">
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => setLanguage(lang.code)}
            className={`w-full px-4 py-2 text-left text-sm flex items-center gap-2.5 hover:bg-[#E1CBC8]/50 transition-colors ${
              language === lang.code ? 'bg-[#D5A09B]/10 font-semibold text-[#D5A09B]' : ''
            }`}
          >
            <span>{lang.flag}</span>
            <span>{lang.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
