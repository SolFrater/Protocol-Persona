import React, { useState } from 'react';
import { Globe } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { Language, languageNames } from '../i18n/translations';

const LanguageSelector: React.FC = () => {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const languages: Language[] = ['pt', 'es', 'en', 'ar', 'fr', 'de'];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-2 rounded-full hover:bg-white/10 transition-all"
      >
        <Globe className="w-4 h-4 text-white" />
        <span className="text-xs font-black uppercase tracking-wider text-white hidden md:inline">
          {languageNames[language]}
        </span>
      </button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />

          {/* Dropdown */}
          <div className="absolute top-full mt-2 right-0 z-50 bg-slate-900 border border-white/10 rounded-2xl shadow-2xl overflow-hidden min-w-[180px]">
            {languages.map((lang) => (
              <button
                key={lang}
                onClick={() => {
                  setLanguage(lang);
                  setIsOpen(false);
                }}
                className={`w-full px-4 py-3 text-left text-sm font-bold hover:bg-white/10 transition-colors flex items-center justify-between ${
                  language === lang ? 'bg-white/5 text-white' : 'text-white/70'
                }`}
              >
                <span>{languageNames[lang]}</span>
                {language === lang && (
                  <span className="text-green-400">✓</span>
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default LanguageSelector;
