import React from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CalendarClock,
  Check,
  ClipboardCheck,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';
import type { PageTranslations } from '../data/pages';

interface GuidesViewProps {
  pageT: PageTranslations;
  checkedDocs: Record<string, boolean>;
  onToggleDoc: (docId: string) => void;
  onBackToChecker: () => void;
}

export const GuidesView: React.FC<GuidesViewProps> = ({
  pageT,
  checkedDocs,
  onToggleDoc,
  onBackToChecker,
}) => {
  const g = pageT.guides;
  const readyCount = g.quickChecklist.filter((item) =>
    Boolean(checkedDocs[item.docId])
  ).length;
  const totalCount = g.quickChecklist.length;
  const progressPercent = Math.round((readyCount / totalCount) * 100);

  return (
    <div className="space-y-8" data-testid="guides-view">
      {/* Top Action Strip */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          data-testid="back-to-checker-btn"
          onClick={onBackToChecker}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#E3E8EE] bg-white px-3.5 py-2 text-xs font-semibold text-[#0A2540] hover:bg-slate-50 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0077E6]"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#0077E6]" aria-hidden="true" />
          <span>{pageT.backToChecker}</span>
        </button>
      </div>

      {/* View Hero Header */}
      <section className="rounded-2xl border border-[#E3E8EE] bg-white p-6 sm:p-8 shadow-[0_1px_2px_rgba(10,37,64,0.04)]">
        <p className="text-xs font-semibold text-[#0077E6]">{g.eyebrow}</p>
        <h1 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0A2540] text-balance">
          {g.title}
        </h1>
        <p className="mt-2.5 max-w-3xl text-sm sm:text-base leading-relaxed text-[#425466] text-pretty">
          {g.subtitle}
        </p>
      </section>

      {/* Section 01: Karnataka SSP 2026-27 Active Post-Matric Deadlines */}
      <section
        aria-labelledby="ssp-deadlines-heading"
        className="rounded-2xl border border-[#E3E8EE] bg-white overflow-hidden shadow-[0_1px_2px_rgba(10,37,64,0.04)]"
      >
        <div className="border-b border-[#E3E8EE] px-6 py-5">
          <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#0077E6]">
            <span>01</span>
            <span>·</span>
            <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>SSP 2026–27</span>
          </div>
          <h2
            id="ssp-deadlines-heading"
            className="mt-1.5 font-display text-xl font-bold text-[#0A2540]"
          >
            {g.sspSectionTitle}
          </h2>
          <p className="mt-1 text-sm text-[#425466]">{g.sspSectionSubtitle}</p>
        </div>

        {/* Desktop & Tablet Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E3E8EE] bg-[#F6F9FC] text-xs font-semibold text-[#425466]">
                <th className="px-6 py-3.5">{g.sspTableHeaders.department}</th>
                <th className="px-6 py-3.5 whitespace-nowrap">
                  {g.sspTableHeaders.status}
                </th>
                <th className="px-6 py-3.5 text-right whitespace-nowrap">
                  {g.sspTableHeaders.deadline}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E3E8EE] text-sm">
              {g.sspDeadlines.map((row) => {
                const isActive = row.status === 'active';
                return (
                  <tr
                    key={row.id}
                    className={isActive ? 'bg-white hover:bg-[#F6F9FC]/60' : 'bg-[#FFFBEB]/40'}
                  >
                    <td className="px-6 py-4">
                      <div className="font-semibold text-[#0A2540]">
                        {row.department}
                      </div>
                      <div className="mt-0.5 text-xs text-[#425466]">
                        {row.scope}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                          isActive ? 'text-[#059669]' : 'text-[#B45309]'
                        }`}
                      >
                        {isActive ? (
                          <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        ) : (
                          <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        )}
                        {g.statusLabels[row.status]}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right whitespace-nowrap font-mono text-xs sm:text-sm font-semibold text-[#0A2540] tabular-nums">
                      {row.deadlineDate}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Cards */}
        <div className="md:hidden divide-y divide-[#E3E8EE]">
          {g.sspDeadlines.map((row) => {
            const isActive = row.status === 'active';
            return (
              <div
                key={row.id}
                className={`p-4 space-y-2 ${isActive ? 'bg-white' : 'bg-[#FFFBEB]/50'}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                      isActive ? 'text-[#059669]' : 'text-[#B45309]'
                    }`}
                  >
                    {isActive ? (
                      <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    ) : (
                      <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    )}
                    {g.statusLabels[row.status]}
                  </span>
                  <span className="font-mono text-xs font-bold text-[#0A2540] tabular-nums">
                    {row.deadlineDate}
                  </span>
                </div>
                <div className="font-semibold text-sm text-[#0A2540]">
                  {row.department}
                </div>
                <p className="text-xs leading-relaxed text-[#425466]">
                  {row.scope}
                </p>
              </div>
            );
          })}
        </div>

        {/* Closed Departments Advisory Banner */}
        <div className="border-t border-[#FDE68A] bg-[#FFFBEB]/70 px-6 py-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <AlertTriangle
              className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#D97706]"
              aria-hidden="true"
            />
            <div>
              <h3 className="text-xs font-bold text-[#92400E]">
                {g.closedAlertTitle}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#78350F]">
                {g.closedAlertBody}
              </p>
            </div>
          </div>
          <a
            href="https://ssp.postmatric.karnataka.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#F59E0B]/40 bg-white px-3.5 py-2 text-xs font-semibold text-[#92400E] hover:bg-amber-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0077E6]"
          >
            <span>{g.closedAlertPortalBtn}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Section 02: NSP 2026-27 Key Updates (Solid Civic Navy Section) */}
      <section
        aria-labelledby="nsp-updates-heading"
        className="rounded-2xl border border-[#1E3A5F] bg-[#0A2540] p-6 sm:p-8 text-white"
      >
        <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#7DB8FF]">
          <span>02</span>
          <span>·</span>
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span>NSP 2026–27</span>
        </div>
        <h2
          id="nsp-updates-heading"
          className="mt-1.5 font-display text-xl sm:text-2xl font-bold text-white"
        >
          {g.nspSectionTitle}
        </h2>
        <p className="mt-1 text-sm text-[#CBD5E1]">{g.nspSectionSubtitle}</p>

        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {g.nspUpdates.map((item) => (
            <article
              key={item.code}
              className="rounded-xl border border-[#1E3A5F] bg-[#0F2F4F] p-5 flex flex-col justify-between"
            >
              <div>
                <div className="font-mono text-xs font-semibold text-[#5AD1FF] tabular-nums">
                  {item.code}
                </div>
                <h3 className="mt-2 font-display text-base sm:text-lg font-bold leading-snug text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#E2E8F0]">
                  {item.summary}
                </p>
              </div>
              <div className="mt-4 border-t border-[#1E3A5F] pt-3 text-xs leading-relaxed text-[#93C5FD]">
                {item.actionTip}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Section 03: Interactive Quick Checklist Guide (Synced to localStorage) */}
      <section
        aria-labelledby="quick-checklist-heading"
        className="rounded-2xl border border-[#E3E8EE] bg-white p-6 sm:p-8 shadow-[0_1px_2px_rgba(10,37,64,0.04)]"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-[#E3E8EE] pb-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#0077E6]">
              <span>03</span>
              <span>·</span>
              <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>READY CHECKLIST</span>
            </div>
            <h2
              id="quick-checklist-heading"
              className="mt-1.5 font-display text-xl font-bold text-[#0A2540]"
            >
              {g.checklistSectionTitle}
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-[#425466]">
              {g.checklistSectionSubtitle}
            </p>
          </div>

          <div className="shrink-0 rounded-xl border border-[#E3E8EE] bg-[#F6F9FC] px-4 py-3 min-w-[200px]">
            <div className="flex items-baseline justify-between gap-3">
              <span
                data-testid="guides-checklist-progress"
                className="font-mono text-lg font-bold text-[#059669] tabular-nums"
              >
                {readyCount} / {totalCount}
              </span>
              <span className="text-xs font-medium text-[#425466]">
                {g.checklistProgressSuffix}
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E3E8EE]">
              <div
                className="h-full rounded-full bg-[#059669] transition-all duration-200"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div className="mt-1.5 text-[11px] text-[#5C6B80]">
              {g.checklistSavedHint}
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {g.quickChecklist.map((item) => {
            const isChecked = Boolean(checkedDocs[item.docId]);
            return (
              <div
                key={item.docId}
                className={`flex flex-col justify-between rounded-xl border p-4 sm:p-5 transition-colors ${
                  isChecked
                    ? 'border-[#A7F3D0] bg-[#ECFDF5]/50'
                    : 'border-[#E3E8EE] bg-[#F6F9FC]/60 hover:bg-white'
                }`}
              >
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => onToggleDoc(item.docId)}
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                      isChecked
                        ? 'border-[#059669] bg-[#059669] text-white'
                        : 'border-slate-300 bg-white'
                    }`}
                  >
                    {isChecked && <Check className="h-3.5 w-3.5" />}
                  </span>
                  <div>
                    <span className="block font-display text-sm sm:text-base font-bold text-[#0A2540]">
                      {item.title}
                    </span>
                    <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#425466]">
                      {item.description}
                    </p>
                  </div>
                </label>

                <div className="mt-4 border-t border-[#E3E8EE]/80 pt-3 flex justify-end">
                  <a
                    href={item.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0077E6] hover:text-[#0A2540] transition-colors whitespace-nowrap"
                  >
                    <span>{item.verifyLabel}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
