import React from 'react';
import { BookOpen, GraduationCap, SlidersHorizontal } from 'lucide-react';
import type { PageTranslations } from '../data/pages';
import type { Translations } from '../data/translations';
import type { AppView, Language } from '../types/scheme';

interface NavbarProps {
  language: Language;
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  onLanguageChange: (lang: Language) => void;
  t: Translations;
  pageT: PageTranslations;
}

export const Navbar: React.FC<NavbarProps> = ({
  language,
  activeView,
  onNavigate,
  onLanguageChange,
  t,
  pageT,
}) => {
  const isCheckerActive = activeView === 'checker';
  const isGuidesActive = activeView === 'guides';

  return (
    <header className="no-print sticky top-0 z-30 border-b border-[#E3E8EE] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Brand Title */}
        <button
          type="button"
          onClick={() => onNavigate('checker')}
          className="flex cursor-pointer items-center gap-2.5 whitespace-nowrap shrink-0 text-[#0A2540] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0077E6] rounded-md text-left"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0A2540] text-white shadow-xs">
            <GraduationCap className="h-4.5 w-4.5" aria-hidden="true" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight">
            {t.brandName}
          </span>
        </button>

        {/* Zone 2: Desktop Primary View Tabs */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1 rounded-lg border border-[#E3E8EE] bg-[#F6F9FC] p-1"
        >
          <button
            type="button"
            data-testid="nav-tab-checker"
            onClick={() => onNavigate('checker')}
            aria-current={isCheckerActive ? 'page' : undefined}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-all focus-visible:outline-2 focus-visible:outline-[#0077E6] ${
              isCheckerActive
                ? 'bg-white text-[#0A2540] shadow-xs border border-[#E3E8EE]'
                : 'text-[#425466] hover:text-[#0A2540]'
            }`}
          >
            <SlidersHorizontal
              className={`h-3.5 w-3.5 ${isCheckerActive ? 'text-[#0077E6]' : 'text-[#5C6B80]'}`}
              aria-hidden="true"
            />
            <span>{pageT.navTabs.checker}</span>
          </button>

          <button
            type="button"
            data-testid="nav-tab-guides"
            onClick={() => onNavigate('guides')}
            aria-current={isGuidesActive ? 'page' : undefined}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-all focus-visible:outline-2 focus-visible:outline-[#0077E6] ${
              isGuidesActive
                ? 'bg-white text-[#0A2540] shadow-xs border border-[#E3E8EE]'
                : 'text-[#425466] hover:text-[#0A2540]'
            }`}
          >
            <BookOpen
              className={`h-3.5 w-3.5 ${isGuidesActive ? 'text-[#0077E6]' : 'text-[#5C6B80]'}`}
              aria-hidden="true"
            />
            <span>{pageT.navTabs.guides}</span>
          </button>
        </nav>

        {/* Zone 3: Language Pill Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            role="group"
            aria-label="Language selection"
            className="inline-flex items-center rounded-full border border-[#E3E8EE] bg-[#F6F9FC] p-0.5"
          >
            <button
              type="button"
              data-testid="lang-btn-en"
              onClick={() => onLanguageChange('en')}
              aria-pressed={language === 'en'}
              className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-[#0077E6] ${
                language === 'en'
                  ? 'bg-[#0077E6] text-white shadow-xs'
                  : 'text-[#425466] hover:text-[#0A2540]'
              }`}
            >
              {t.langToggleEn}
            </button>
            <button
              type="button"
              data-testid="lang-btn-kn"
              onClick={() => onLanguageChange('kn')}
              aria-pressed={language === 'kn'}
              className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-[#0077E6] ${
                language === 'kn'
                  ? 'bg-[#0077E6] text-white shadow-xs'
                  : 'text-[#425466] hover:text-[#0A2540]'
              }`}
            >
              {t.langToggleKn}
            </button>
          </div>
        </div>
      </div>

      {/* Compact Mobile Navigation Tabs Row */}
      <nav
        aria-label="Mobile navigation"
        className="flex md:hidden border-t border-[#E3E8EE] bg-[#F6F9FC] px-2 py-1.5 gap-1 overflow-x-auto"
      >
        <button
          type="button"
          onClick={() => onNavigate('checker')}
          aria-current={isCheckerActive ? 'page' : undefined}
          className={`min-w-0 flex-1 inline-flex cursor-pointer items-center justify-center gap-1 rounded-md px-1.5 py-1.5 text-[11px] font-semibold whitespace-nowrap transition-all ${
            isCheckerActive
              ? 'bg-white text-[#0A2540] border border-[#E3E8EE] shadow-xs'
              : 'text-[#425466]'
          }`}
        >
          <SlidersHorizontal
            className={`h-3 w-3 shrink-0 ${isCheckerActive ? 'text-[#0077E6]' : 'text-[#5C6B80]'}`}
            aria-hidden="true"
          />
          <span className="truncate">{pageT.navTabs.checker}</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('guides')}
          aria-current={isGuidesActive ? 'page' : undefined}
          className={`min-w-0 flex-1 inline-flex cursor-pointer items-center justify-center gap-1 rounded-md px-1.5 py-1.5 text-[11px] font-semibold whitespace-nowrap transition-all ${
            isGuidesActive
              ? 'bg-white text-[#0A2540] border border-[#E3E8EE] shadow-xs'
              : 'text-[#425466]'
          }`}
        >
          <BookOpen
            className={`h-3 w-3 shrink-0 ${isGuidesActive ? 'text-[#0077E6]' : 'text-[#5C6B80]'}`}
            aria-hidden="true"
          />
          <span className="truncate">{pageT.navTabs.guides}</span>
        </button>
      </nav>
    </header>
  );
};
