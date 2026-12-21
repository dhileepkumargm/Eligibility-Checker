import React from 'react';
import {
  AlertCircle,
  Bookmark,
  Check,
  ClipboardCheck,
  Clock,
  ExternalLink,
  Info,
  Layers,
} from 'lucide-react';
import type { Translations } from '../data/translations';
import type {
  ApplicationStatus,
  Language,
  PortalType,
  SchemeEvaluation,
} from '../types/scheme';
import { getDocumentProgress } from '../utils/matching';

interface SchemeCardProps {
  evaluation: SchemeEvaluation;
  checkedDocs: Record<string, boolean>;
  savedStatus?: ApplicationStatus;
  language: Language;
  t: Translations;
  onOpenChecklist: (schemeId: string) => void;
  onToggleSave: (schemeId: string) => void;
  onChangeStatus: (schemeId: string, status: ApplicationStatus) => void;
}

const PORTAL_TEXT_STYLES: Record<PortalType, string> = {
  'Karnataka SSP': 'text-[#0077E6]',
  'National Portal (NSP)': 'text-[#047857]',
  'Seva Sindhu / Welfare': 'text-[#B45309]',
};

export const SchemeCard: React.FC<SchemeCardProps> = ({
  evaluation,
  checkedDocs,
  savedStatus,
  language,
  t,
  onOpenChecklist,
  onToggleSave,
  onChangeStatus,
}) => {
  const {
    scheme,
    isMatched,
    matchReasons,
    mismatchReasons,
    effectiveBenefitText,
    urgency,
  } = evaluation;
  const docProgress = getDocumentProgress(scheme, checkedDocs);
  const isSaved = Boolean(savedStatus);

  const urgencyText =
    urgency.isClosingSoon && urgency.daysRemaining !== null
      ? urgency.daysRemaining === 0
        ? t.closingToday
        : t.closingInDays.replace('{days}', String(urgency.daysRemaining))
      : null;

  const expiredText = urgency.isExpired
    ? t.closedCheckExtension.replace('{date}', scheme.deadline[language])
    : null;

  return (
    <article
      data-testid={`scheme-card-${scheme.id}`}
      className={`flex flex-col justify-between rounded-xl border bg-white p-5 transition-colors ${
        isMatched
          ? 'border-[#E3E8EE] hover:border-[#CBD5E1]'
          : 'border-[#E3E8EE] bg-slate-50/70 opacity-90'
      }`}
    >
      <div>
        {/* Clean Unboxed Header Metadata + Save Action */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
            <span
              className={`font-semibold whitespace-nowrap ${PORTAL_TEXT_STYLES[scheme.portalType]}`}
            >
              {t.portalTabs[scheme.portalType]}
            </span>

            <span className="text-[#CBD5E1]" aria-hidden="true">
              ·
            </span>

            {urgencyText ? (
              <span className="inline-flex items-center gap-1 font-semibold text-[#B45309] tabular-nums whitespace-nowrap">
                <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>{urgencyText}</span>
              </span>
            ) : expiredText ? (
              <span className="inline-flex items-center gap-1 font-semibold text-[#B45309] tabular-nums">
                <AlertCircle className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>{expiredText}</span>
              </span>
            ) : (
              <span className="font-medium text-[#425466] tabular-nums">
                {t.deadlineLabel}: {scheme.deadline[language]}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onToggleSave(scheme.id)}
            aria-pressed={isSaved}
            aria-label={`${isSaved ? t.savedSchemeBtn : t.saveSchemeBtn}: ${scheme.title[language]}`}
            className={`inline-flex cursor-pointer items-center gap-1 rounded-md border px-2.5 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0077E6] ${
              isSaved
                ? 'border-[#0077E6] bg-[#EFF6FF] text-[#0077E6]'
                : 'border-[#E3E8EE] bg-white text-[#425466] hover:bg-slate-50 hover:text-[#0A2540]'
            }`}
          >
            <Bookmark
              className={`h-3 w-3 ${isSaved ? 'fill-[#0077E6]' : ''}`}
              aria-hidden="true"
            />
            <span>{isSaved ? t.savedSchemeBtn : t.saveSchemeBtn}</span>
          </button>
        </div>

        {/* Title & Issuing Department */}
        <h3 className="mt-2.5 font-display text-base font-bold leading-snug text-[#0A2540]">
          {scheme.title[language]}
        </h3>
        <p className="mt-1 text-xs font-medium text-[#425466]">
          {scheme.department[language]}
        </p>

        {/* Benefit Highlight */}
        <div className="mt-3.5 rounded-lg border border-[#E3E8EE] bg-[#F6F9FC] px-3.5 py-2.5">
          <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-[#425466]">
            <span>{t.benefitLabel}</span>
            {urgencyText && (
              <span className="font-mono tabular-nums">{scheme.deadline[language]}</span>
            )}
          </div>
          <div className="mt-0.5 text-sm font-bold text-[#0A2540] tabular-nums">
            {effectiveBenefitText[language]}
          </div>
        </div>

        {/* Short Description */}
        <p className="mt-3 text-sm leading-relaxed text-[#425466]">
          {scheme.shortDescription[language]}
        </p>

        {/* Why You Match / Why Not Matched (Clean Unboxed Criteria List) */}
        {isMatched ? (
          <div className="mt-3.5 border-t border-[#E3E8EE]/80 pt-3">
            <div className="text-[11px] font-semibold text-[#047857] mb-1.5">
              {t.whyYouMatch}
            </div>
            <ul className="flex flex-wrap gap-x-3.5 gap-y-1 text-xs text-[#0A2540]">
              {matchReasons.map((reason) => (
                <li
                  key={reason.key}
                  className="inline-flex items-center gap-1 font-medium"
                >
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#059669]" aria-hidden="true" />
                  <span>{reason.label[language]}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="mt-3.5 border-t border-[#E3E8EE]/80 pt-3">
            <div className="text-[11px] font-semibold text-[#B45309] mb-1.5">
              {t.whyNotMatched}
            </div>
            <ul className="flex flex-wrap gap-x-3.5 gap-y-1 text-xs text-[#92400E]">
              {mismatchReasons.map((reason) => (
                <li
                  key={reason.key}
                  className="inline-flex items-center gap-1 font-medium"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0 text-[#D97706]" aria-hidden="true" />
                  <span>{reason.label[language]}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Special Condition & Stacking Advisories */}
        {(scheme.additionalCondition || scheme.stackingNote) && (
          <div className="mt-3 space-y-1.5 text-xs text-[#425466]">
            {scheme.additionalCondition && (
              <div className="flex items-start gap-1.5">
                <Info
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0077E6]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-medium text-[#0A2540]">
                    {t.specialConditionPrefix}:
                  </strong>{' '}
                  {scheme.additionalCondition[language]}
                </span>
              </div>
            )}
            {scheme.stackingNote && (
              <div className="flex items-start gap-1.5">
                <Layers
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#059669]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-medium text-[#0A2540]">
                    {t.stackingNotePrefix}:
                  </strong>{' '}
                  {scheme.stackingNote[language]}
                </span>
              </div>
            )}
          </div>
        )}

        {/* Inline Application Status Tracker (visible when Saved) */}
        {savedStatus && (
          <div className="mt-3.5 flex items-center justify-between gap-2 rounded-lg border border-[#BFDBFE] bg-[#EFF6FF]/60 px-3 py-2">
            <label
              htmlFor={`status-${scheme.id}`}
              className="text-xs font-semibold text-[#0077E6] whitespace-nowrap"
            >
              {t.trackerStatusLabel}
            </label>
            <select
              id={`status-${scheme.id}`}
              value={savedStatus}
              onChange={(e) =>
                onChangeStatus(scheme.id, e.target.value as ApplicationStatus)
              }
              className="cursor-pointer rounded-md border border-[#BFDBFE] bg-white px-2.5 py-1 text-xs font-semibold text-[#0A2540] focus:outline-none focus:ring-2 focus:ring-[#0077E6]/20"
            >
              {(
                Object.keys(t.applicationStatuses) as Array<ApplicationStatus>
              ).map((stKey) => (
                <option key={stKey} value={stKey}>
                  {t.applicationStatuses[stKey]}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Footer Actions */}
      <div className="mt-5 border-t border-[#E3E8EE] pt-3.5 flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onOpenChecklist(scheme.id)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#E3E8EE] bg-white px-3 py-2 text-xs font-semibold text-[#0A2540] hover:bg-slate-50 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0077E6]"
        >
          <ClipboardCheck
            className="h-3.5 w-3.5 text-[#0077E6]"
            aria-hidden="true"
          />
          <span>{t.documentChecklistBtn}</span>
          <span className="ml-0.5 font-mono text-[11px] text-[#059669] tabular-nums">
            ({docProgress.ready}/{docProgress.total})
          </span>
        </button>

        <a
          href={scheme.officialUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#0077E6] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0066CC] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0077E6]"
        >
          <span>{t.applyOfficialBtn}</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
};
