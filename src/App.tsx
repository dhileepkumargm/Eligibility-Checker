import { useEffect, useMemo, useState } from 'react';
import { SearchX } from 'lucide-react';
import { ApplicationGuide } from './components/ApplicationGuide';
import { DocumentDrawer } from './components/DocumentDrawer';
import { EligibilityPanel } from './components/EligibilityPanel';
import { Footer } from './components/Footer';
import { FooterPages } from './components/FooterPages';
import { GuidesView } from './components/GuidesView';
import { Navbar } from './components/Navbar';
import { PrintSummary } from './components/PrintSummary';
import { ReportBuilderView } from './components/ReportBuilderView';
import { SchemeCard } from './components/SchemeCard';
import { SummaryKpiBar } from './components/SummaryKpiBar';
import { PAGE_TRANSLATIONS } from './data/pages';
import { DEMO_PRESETS, DOCS, SCHEMES } from './data/schemes';
import { TRANSLATIONS } from './data/translations';
import type {
  ApplicationStatus,
  AppView,
  Language,
  PortalType,
  SortOrder,
  UserProfile,
} from './types/scheme';
import { parseViewFromHash } from './utils/contactValidation';
import {
  calculateSummaryStats,
  evaluateAllSchemes,
  filterAndSortEvaluations,
  parseProfileFromQuery,
  serializeProfileToQuery,
} from './utils/matching';

const DOCS_STORAGE_KEY = 'schemematch_checked_docs_v1';
const SAVED_STORAGE_KEY = 'schemematch_saved_schemes_v1';
const LANG_STORAGE_KEY = 'schemematch_lang_v1';

const DEFAULT_PROFILE: UserProfile = { ...DEMO_PRESETS[0].profile };

function loadInitialCheckedDocs(): Record<string, boolean> {
  try {
    const raw = window.localStorage.getItem(DOCS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function loadInitialSavedSchemes(): Record<string, ApplicationStatus> {
  try {
    const raw = window.localStorage.getItem(SAVED_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function loadInitialProfileAndLang(): {
  profile: UserProfile;
  language: Language;
  presetId: string | null;
} {
  let fallbackLang: Language = 'en';
  try {
    if (window.localStorage.getItem(LANG_STORAGE_KEY) === 'kn') {
      fallbackLang = 'kn';
    }
  } catch {
    // ignore storage errors
  }

  const parsed = parseProfileFromQuery(
    window.location.search,
    DEFAULT_PROFILE
  );
  if (parsed.hasParams) {
    return {
      profile: parsed.profile,
      language: parsed.lang ?? fallbackLang,
      presetId: null,
    };
  }
  return {
    profile: DEFAULT_PROFILE,
    language: fallbackLang,
    presetId: DEMO_PRESETS[0].id,
  };
}

export default function App() {
  const initial = useMemo(loadInitialProfileAndLang, []);

  const [language, setLanguage] = useState<Language>(initial.language);
  const [activeView, setActiveView] = useState<AppView>(() =>
    parseViewFromHash(window.location.hash)
  );
  const [profile, setProfile] = useState<UserProfile>(initial.profile);
  const [activePresetId, setActivePresetId] = useState<string | null>(
    initial.presetId
  );
  const [portalFilter, setPortalFilter] = useState<'All' | PortalType>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('benefit');
  const [showAllSchemes, setShowAllSchemes] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);
  const [copiedShareLink, setCopiedShareLink] = useState(false);

  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>(
    loadInitialCheckedDocs
  );
  const [savedSchemes, setSavedSchemes] = useState<
    Record<string, ApplicationStatus>
  >(loadInitialSavedSchemes);
  const [activeSchemeId, setActiveSchemeId] = useState<string | null>(null);

  const t = TRANSLATIONS[language];
  const pageT = PAGE_TRANSLATIONS[language];

  useEffect(() => {
    const handleHashChange = () => {
      setActiveView(parseViewFromHash(window.location.hash));
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language === 'kn' ? 'kn' : 'en';
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // ignore storage errors
    }
  }, [language]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        DOCS_STORAGE_KEY,
        JSON.stringify(checkedDocs)
      );
    } catch {
      // ignore storage errors
    }
  }, [checkedDocs]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        SAVED_STORAGE_KEY,
        JSON.stringify(savedSchemes)
      );
    } catch {
      // ignore storage errors
    }
  }, [savedSchemes]);

  const evaluations = useMemo(
    () => evaluateAllSchemes(SCHEMES, profile),
    [profile]
  );

  const stats = useMemo(
    () => calculateSummaryStats(evaluations),
    [evaluations]
  );

  const filteredEvaluations = useMemo(
    () =>
      filterAndSortEvaluations(evaluations, {
        portalFilter,
        searchQuery,
        showAllSchemes,
        savedOnly,
        sortOrder,
        savedSchemes,
      }),
    [
      evaluations,
      portalFilter,
      searchQuery,
      showAllSchemes,
      savedOnly,
      sortOrder,
      savedSchemes,
    ]
  );

  const activeScheme = useMemo(
    () => SCHEMES.find((s) => s.id === activeSchemeId) ?? null,
    [activeSchemeId]
  );

  const totalUniqueDocsCount = Object.keys(DOCS).length;
  const savedDocsCount = Object.keys(DOCS).filter(
    (docId) => checkedDocs[docId]
  ).length;
  const savedSchemesCount = Object.keys(savedSchemes).length;

  const handleFieldChange = <K extends keyof UserProfile>(
    key: K,
    value: UserProfile[K]
  ) => {
    setActivePresetId(null);
    setProfile((prev) => ({ ...prev, [key]: value }));
  };

  const handleApplyPreset = (presetId: string, presetProfile: UserProfile) => {
    setActivePresetId(presetId);
    setProfile({ ...presetProfile });
    setPortalFilter('All');
    setSavedOnly(false);
  };

  const handleReset = () => {
    setProfile({
      educationLevel: 'ug',
      category: 'general',
      incomeBracket: '2.5_to_5',
      gender: 'male',
      residentialStatus: 'day_scholar',
      domicile: 'karnataka',
      previousMarksBand: 'any',
      hasDisabilityPwD: false,
      parentOccupation: 'general',
    });
    setActivePresetId(null);
    setPortalFilter('All');
    setSearchQuery('');
    setSortOrder('benefit');
    setShowAllSchemes(false);
    setSavedOnly(false);
  };

  const handleCopyShareLink = async () => {
    const query = serializeProfileToQuery(profile, language);
    const shareUrl = `${window.location.origin}${window.location.pathname}?${query}`;
    window.history.replaceState(null, '', `?${query}`);
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      // Clipboard API may be blocked in some contexts; URL bar still updated cleanly
    }
    setCopiedShareLink(true);
    window.setTimeout(() => setCopiedShareLink(false), 2500);
  };

  const handleCheckEligibilityScroll = () => {
    const el = document.getElementById('results-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleToggleDoc = (docId: string) => {
    setCheckedDocs((prev) => ({
      ...prev,
      [docId]: !prev[docId],
    }));
  };

  const handleToggleSaveScheme = (schemeId: string) => {
    setSavedSchemes((prev) => {
      const next = { ...prev };
      if (next[schemeId]) {
        delete next[schemeId];
      } else {
        next[schemeId] = 'saved';
      }
      return next;
    });
  };

  const handleChangeSchemeStatus = (
    schemeId: string,
    status: ApplicationStatus
  ) => {
    setSavedSchemes((prev) => ({
      ...prev,
      [schemeId]: status,
    }));
  };

  const handleNavigate = (view: AppView) => {
    setActiveView(view);
    const nextHash = view === 'checker' ? '' : `#${view}`;
    if (window.location.hash !== nextHash) {
      window.history.replaceState(
        null,
        '',
        `${window.location.pathname}${window.location.search}${nextHash}`
      );
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleClearBrowserData = () => {
    setCheckedDocs({});
    setSavedSchemes({});
    try {
      window.localStorage.removeItem(DOCS_STORAGE_KEY);
      window.localStorage.removeItem(SAVED_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F6F9FC] text-[#0A2540]">
      <Navbar
        language={language}
        activeView={activeView}
        onNavigate={handleNavigate}
        onLanguageChange={setLanguage}
        t={t}
        pageT={pageT}
      />

      <main
        className={`mx-auto w-full flex-1 px-4 py-7 sm:px-6 lg:px-8 space-y-6 ${
          activeView === 'report' ? 'max-w-[1440px]' : 'no-print max-w-7xl'
        }`}
      >
        {activeView === 'guides' ? (
          <GuidesView
            pageT={pageT}
            checkedDocs={checkedDocs}
            onToggleDoc={handleToggleDoc}
            onBackToChecker={() => handleNavigate('checker')}
          />
        ) : activeView === 'report' ? (
          <ReportBuilderView
            pageT={pageT}
            onBackToChecker={() => handleNavigate('checker')}
          />
        ) : activeView !== 'checker' ? (
          <FooterPages
            view={activeView}
            pageT={pageT}
            onBackToChecker={() => handleNavigate('checker')}
            onClearBrowserData={handleClearBrowserData}
          />
        ) : (
          <>
            {/* Clean Civic Typographic Header */}
            <section className="border-b border-[#E3E8EE] pb-5">
              <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
                <div className="max-w-3xl space-y-1.5">
                  <p className="text-xs font-semibold text-[#0077E6]">
                    {t.heroEyebrow}
                  </p>
                  <h1 className="font-display text-2xl sm:text-3xl lg:text-[2.1rem] font-bold tracking-tight text-[#0A2540] text-balance leading-[1.15]">
                    {t.heroTitle}
                  </h1>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#425466] text-pretty">
                    {t.heroDescription}
                  </p>
                </div>

                <div className="flex items-center justify-between lg:flex-col lg:items-end gap-1 shrink-0">
                  <span className="text-xs font-mono font-medium text-[#425466] tabular-nums">
                    AY 2026–27 · SSP · NSP · Seva Sindhu
                  </span>
                  <button
                    type="button"
                    onClick={() => handleNavigate('guides')}
                    className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#0077E6] hover:text-[#0A2540] transition-colors whitespace-nowrap"
                  >
                    <span>{pageT.navTabs.guides}</span>
                    <span aria-hidden="true">-&gt;</span>
                  </button>
                </div>
              </div>
            </section>

        {/* Eligibility Checker + Precision Filters + Quick Demo Presets */}
        <EligibilityPanel
          profile={profile}
          activePresetId={activePresetId}
          language={language}
          copiedShareLink={copiedShareLink}
          t={t}
          onChangeField={handleFieldChange}
          onApplyPreset={handleApplyPreset}
          onReset={handleReset}
          onCopyShareLink={handleCopyShareLink}
          onCheckEligibility={handleCheckEligibilityScroll}
        />

        {/* KPI Bar + Portal Filters + Sort + Saved Filter */}
        <SummaryKpiBar
          stats={stats}
          savedDocsCount={savedDocsCount}
          totalUniqueDocsCount={totalUniqueDocsCount}
          savedSchemesCount={savedSchemesCount}
          portalFilter={portalFilter}
          searchQuery={searchQuery}
          sortOrder={sortOrder}
          showAllSchemes={showAllSchemes}
          savedOnly={savedOnly}
          t={t}
          onPortalChange={setPortalFilter}
          onSearchChange={setSearchQuery}
          onSortChange={setSortOrder}
          onToggleShowAll={setShowAllSchemes}
          onToggleSavedOnly={setSavedOnly}
        />

        {/* Results Subheader */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs font-medium text-[#475569]">
            {showAllSchemes ? t.showingAllCount : t.showingMatchedOnly} ·{' '}
            <span className="font-semibold text-[#0F172A] tabular-nums">
              {filteredEvaluations.length}
            </span>
          </p>
        </div>

        {/* Matched / Filtered Scheme Grid */}
        {filteredEvaluations.length === 0 ? (
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-8 sm:p-12 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569]">
              <SearchX className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-display text-base font-bold text-[#0F172A]">
              {t.emptyTitle}
            </h3>
            <p className="mx-auto mt-1.5 max-w-md text-sm text-[#475569]">
              {t.emptyDescription}
            </p>
            {!showAllSchemes && (
              <button
                type="button"
                onClick={() => {
                  setSavedOnly(false);
                  setShowAllSchemes(true);
                }}
                className="mt-5 inline-flex cursor-pointer items-center rounded-lg bg-[#0077E6] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0066CC] transition-colors focus-visible:outline-2 focus-visible:outline-[#0077E6]"
              >
                {t.emptyActionShowAll}
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {filteredEvaluations.map((evaluation) => (
              <SchemeCard
                key={evaluation.scheme.id}
                evaluation={evaluation}
                checkedDocs={checkedDocs}
                savedStatus={savedSchemes[evaluation.scheme.id]}
                language={language}
                t={t}
                onOpenChecklist={setActiveSchemeId}
                onToggleSave={handleToggleSaveScheme}
                onChangeStatus={handleChangeSchemeStatus}
              />
            ))}
          </div>
        )}

        {/* 4-Step Application Guide + Direct Verification Portals + Rejection Warnings */}
        <ApplicationGuide t={t} />
          </>
        )}
      </main>

      <Footer
        t={t}
        pageT={pageT}
        activeView={activeView}
        onNavigate={handleNavigate}
      />

      {/* Slide-over Document Readiness Drawer */}
      <DocumentDrawer
        scheme={activeScheme}
        checkedDocs={checkedDocs}
        language={language}
        t={t}
        onToggleDoc={handleToggleDoc}
        onClose={() => setActiveSchemeId(null)}
      />

      {/* Print-Friendly Summary View */}
      <PrintSummary
        profile={profile}
        evaluations={evaluations}
        checkedDocs={checkedDocs}
        savedSchemes={savedSchemes}
        language={language}
        t={t}
      />
    </div>
  );
}
