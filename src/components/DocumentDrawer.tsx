import React, { useEffect } from 'react';
import { Check, ExternalLink, X } from 'lucide-react';
import type { Translations } from '../data/translations';
import type { Language, Scheme } from '../types/scheme';
import { getDocumentProgress } from '../utils/matching';

interface DocumentDrawerProps {
  scheme: Scheme | null;
  checkedDocs: Record<string, boolean>;
  language: Language;
  t: Translations;
  onToggleDoc: (docId: string) => void;
  onClose: () => void;
}

export const DocumentDrawer: React.FC<DocumentDrawerProps> = ({
  scheme,
  checkedDocs,
  language,
  t,
  onToggleDoc,
  onClose,
}) => {
  useEffect(() => {
    if (!scheme) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [scheme, onClose]);

  if (!scheme) {
    return null;
  }

  const progress = getDocumentProgress(scheme, checkedDocs);

  return (
    <div
      className="no-print fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-heading"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#0F172A]/40 backdrop-blur-[1px] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-over Panel */}
      <div className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#E2E8F0] bg-white shadow-xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] px-5 py-4">
          <div>
            <p className="text-xs font-semibold text-[#0077E6]">
              {t.drawerTitle}
            </p>
            <h2
              id="drawer-heading"
              className="mt-1 font-display text-base font-bold text-[#0F172A] leading-snug"
            >
              {scheme.title[language]}
            </h2>
            <p className="mt-1 text-xs text-[#475569]">{t.drawerSubtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.drawerClose}
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#E2E8F0] text-[#475569] hover:bg-slate-50 hover:text-[#0F172A] focus-visible:outline-2 focus-visible:outline-[#0077E6]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Progress Section */}
        <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-[#0F172A]" data-testid="drawer-progress-text">
              {progress.ready} / {progress.total} {t.drawerProgressLabel}
            </span>
            <span className="font-mono text-[#059669] tabular-nums">
              {progress.percent}%
            </span>
          </div>
          <div
            className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#E2E8F0]"
            role="progressbar"
            aria-valuenow={progress.percent}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full rounded-full bg-[#059669] transition-all duration-200"
              style={{ width: `${progress.percent}%` }}
            />
          </div>
          <p className="mt-2.5 text-xs leading-relaxed text-[#475569]">
            {t.drawerSharedNote}
          </p>
        </div>

        {/* Document Checklist */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          <ul className="space-y-2.5">
            {scheme.requiredDocuments.map((doc) => {
              const isChecked = Boolean(checkedDocs[doc.id]);
              return (
                <li key={doc.id}>
                  <label
                    className={`flex min-h-[48px] cursor-pointer items-center gap-3 rounded-lg border px-3.5 py-2.5 transition-colors ${
                      isChecked
                        ? 'border-[#A7F3D0] bg-[#ECFDF5]/60 text-[#0F172A]'
                        : 'border-[#E2E8F0] bg-white text-[#0F172A] hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => onToggleDoc(doc.id)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                        isChecked
                          ? 'border-[#059669] bg-[#059669] text-white'
                          : 'border-slate-300 bg-white'
                      }`}
                    >
                      {isChecked && <Check className="h-3.5 w-3.5" />}
                    </span>
                    <span className="text-sm font-medium leading-snug">
                      {doc.label[language]}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Footer CTA */}
        <div className="flex items-center justify-between gap-3 border-t border-[#E2E8F0] bg-white px-5 py-4">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg border border-[#E2E8F0] bg-white px-4 py-2.5 text-xs font-semibold text-[#475569] hover:bg-slate-50 hover:text-[#0F172A] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#0077E6]"
          >
            {t.drawerClose}
          </button>
          <a
            href={scheme.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0077E6] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0066CC] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0077E6]"
          >
            <span>{t.drawerApplyNow}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
};
