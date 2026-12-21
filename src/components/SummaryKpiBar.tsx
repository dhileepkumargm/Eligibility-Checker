import React from 'react';
import { ArrowUpDown, Bookmark, Search, X } from 'lucide-react';
import type { Translations } from '../data/translations';
import type { PortalType, SortOrder, SummaryStats } from '../types/scheme';
import { formatInr } from '../utils/matching';

interface SummaryKpiBarProps {
  stats: SummaryStats;
  savedDocsCount: number;
  totalUniqueDocsCount: number;
  savedSchemesCount: number;
  portalFilter: 'All' | PortalType;
  searchQuery: string;
  sortOrder: SortOrder;
  showAllSchemes: boolean;
  savedOnly: boolean;
  t: Translations;
  onPortalChange: (portal: 'All' | PortalType) => void;
  onSearchChange: (q: string) => void;
  onSortChange: (sort: SortOrder) => void;
  onToggleShowAll: (showAll: boolean) => void;
  onToggleSavedOnly: (savedOnly: boolean) => void;
}

const PORTAL_TAB_KEYS: Array<'All' | PortalType> = [
  'All',
  'Karnataka SSP',
  'National Portal (NSP)',
  'Seva Sindhu / Welfare',
];

export const SummaryKpiBar: React.FC<SummaryKpiBarProps> = ({
  stats,
  savedDocsCount,
  totalUniqueDocsCount,
  savedSchemesCount,
  portalFilter,
  searchQuery,
  sortOrder,
  showAllSchemes,
  savedOnly,
  t,
  onPortalChange,
  onSearchChange,
  onSortChange,
  onToggleShowAll,
  onToggleSavedOnly,
}) => {
  return (
    <section
      id="results-section"
      aria-label="Eligibility summary and filters"
      className="no-print space-y-4"
    >
      {/* 4-column Civic KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#E2E8F0]">
        <div className="bg-white p-4 sm:p-5">
          <div className="text-xs font-medium text-[#475569]">
            {t.kpiMatchedSchemes}
          </div>
          <div className="mt-1.5 flex items-baseline gap-1.5">
            <span
              data-testid="kpi-matched-count"
              className="font-display text-2xl font-bold text-[#0F172A] tabular-nums"
            >
              {stats.matchedCount}
            </span>
            <span className="text-xs font-medium text-[#475569] tabular-nums">
              / {stats.totalCount}
            </span>
          </div>
          {stats.closingSoonCount > 0 && (
            <div className="mt-1 text-[11px] font-medium text-[#B45309] tabular-nums">
              {stats.closingSoonCount} {t.kpiClosingSoonSub}
            </div>
          )}
        </div>

        <div className="bg-white p-4 sm:p-5">
          <div className="text-xs font-medium text-[#475569]">
            {t.kpiMaxAnnualSupport}
          </div>
          <div
            data-testid="kpi-max-support"
            className="mt-1.5 font-display text-2xl font-bold text-[#059669] tabular-nums"
          >
            {formatInr(stats.maxAnnualSupportInr)}
          </div>
        </div>

        <div className="bg-white p-4 sm:p-5">
          <div className="text-xs font-medium text-[#475569]">
            {t.kpiReadyDocuments}
          </div>
          <div className="mt-1.5 flex items-baseline gap-1.5">
            <span
              data-testid="kpi-ready-docs"
              className="font-display text-2xl font-bold text-[#0077E6] tabular-nums"
            >
              {savedDocsCount}
            </span>
            <span className="text-xs font-medium text-[#475569] tabular-nums">
              / {totalUniqueDocsCount}
            </span>
          </div>
        </div>

        <div className="bg-white p-4 sm:p-5">
          <div className="text-xs font-medium text-[#475569]">
            {t.kpiSavedShortlist}
          </div>
          <div className="mt-1.5 flex items-baseline gap-1.5">
            <span
              data-testid="kpi-saved-count"
              className="font-display text-2xl font-bold text-[#0F172A] tabular-nums"
            >
              {savedSchemesCount}
            </span>
            <span className="text-xs font-medium text-[#475569] tabular-nums">
              / {stats.totalCount}
            </span>
          </div>
        </div>
      </div>

      {/* Filter Bar: Portal Tabs + Search + Sort + Toggles */}
      <div className="flex flex-col gap-3 rounded-xl border border-[#E2E8F0] bg-white p-4">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
          {/* Portal Tabs */}
          <div
            role="tablist"
            aria-label="Filter by portal"
            className="grid grid-cols-2 sm:inline-flex sm:flex-nowrap items-center gap-1 rounded-lg bg-[#F8FAFC] p-1 border border-[#E2E8F0] shrink-0"
          >
            {PORTAL_TAB_KEYS.map((key) => {
              const isSelected = portalFilter === key;
              const count = stats.portalCounts[key];
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onPortalChange(key)}
                  className={`cursor-pointer rounded-md px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-[#0077E6] ${
                    isSelected
                      ? 'bg-white text-[#0F172A] shadow-xs border border-[#E2E8F0]'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  <span>{t.portalTabs[key]}</span>
                  <span className="ml-1.5 text-[11px] font-mono tabular-nums text-[#475569]">
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search, Sort & Filter Toggles */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 min-w-[220px] sm:w-64 sm:flex-initial">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#475569]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={t.searchPlaceholder}
                aria-label={t.searchPlaceholder}
                className="w-full min-h-[38px] rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] pl-9 pr-8 py-1.5 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#0077E6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0077E6]/20"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-[#475569] hover:text-[#0F172A]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 min-h-[38px]">
              <ArrowUpDown className="h-3.5 w-3.5 text-[#475569]" aria-hidden="true" />
              <select
                aria-label={t.sortLabel}
                value={sortOrder}
                onChange={(e) => onSortChange(e.target.value as SortOrder)}
                className="cursor-pointer bg-transparent py-1.5 text-xs font-semibold text-[#0F172A] focus:outline-none"
              >
                {(Object.keys(t.sortOptions) as Array<SortOrder>).map((key) => (
                  <option key={key} value={key}>
                    {t.sortOptions[key]}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => onToggleSavedOnly(!savedOnly)}
              aria-pressed={savedOnly}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 min-h-[38px] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0077E6] ${
                savedOnly
                  ? 'border-[#0077E6] bg-[#0077E6]/10 text-[#0077E6]'
                  : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] hover:bg-slate-100'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {t.savedOnlyLabel} ({savedSchemesCount})
              </span>
            </button>

            <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 min-h-[38px] text-xs font-semibold text-[#0F172A] hover:bg-slate-100 whitespace-nowrap shrink-0 select-none">
              <input
                type="checkbox"
                checked={showAllSchemes}
                onChange={(e) => onToggleShowAll(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-[#0077E6] focus:ring-[#0077E6]"
              />
              <span>{t.showAllSchemesLabel}</span>
            </label>
          </div>
        </div>
      </div>
    </section>
  );
};
