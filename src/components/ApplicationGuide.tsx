import React from 'react';
import { AlertTriangle, ExternalLink } from 'lucide-react';
import type { Translations } from '../data/translations';

interface ApplicationGuideProps {
  t: Translations;
}

export const ApplicationGuide: React.FC<ApplicationGuideProps> = ({ t }) => {
  return (
    <section
      id="application-guide"
      aria-labelledby="guide-heading"
      className="no-print scroll-mt-24 space-y-6"
    >
      {/* 4-Step Horizontal Guide */}
      <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
        <div className="border-b border-[#E2E8F0] pb-4">
          <h2
            id="guide-heading"
            className="font-display text-lg font-bold text-[#0F172A]"
          >
            {t.guideSectionTitle}
          </h2>
          <p className="mt-1 text-sm text-[#475569]">{t.guideSectionSubtitle}</p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {t.guideSteps.map((step) => (
            <div
              key={step.stepNumber}
              className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4"
            >
              <div className="font-mono text-xs font-semibold text-[#0077E6] tabular-nums">
                {step.stepNumber}
              </div>
              <h3 className="mt-1.5 font-display text-sm font-bold text-[#0F172A] leading-snug">
                {step.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Direct Official Verification Portals */}
        <div className="mt-6 border-t border-[#E2E8F0] pt-5">
          <h3 className="text-xs font-bold text-[#0F172A] mb-3">
            {t.verificationLinksTitle}
          </h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {t.verificationLinks.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-2 rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2.5 hover:border-[#0077E6] hover:bg-[#EFF6FF]/40 transition-colors focus-visible:outline-2 focus-visible:outline-[#0077E6]"
              >
                <div className="min-w-0">
                  <div className="truncate text-xs font-bold text-[#0F172A] group-hover:text-[#0077E6]">
                    {link.title}
                  </div>
                  <div className="truncate text-[11px] text-[#475569]">
                    {link.subtitle}
                  </div>
                </div>
                <ExternalLink
                  className="h-3.5 w-3.5 shrink-0 text-[#475569] group-hover:text-[#0077E6]"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* 3 Common Rejection Warnings */}
      <div className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB]/60 p-5 sm:p-6">
        <div className="flex items-center gap-2 text-sm font-bold text-[#92400E]">
          <AlertTriangle
            className="h-4 w-4 shrink-0 text-[#D97706]"
            aria-hidden="true"
          />
          <h3>{t.warningsTitle}</h3>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {t.warnings.map((warning) => (
            <div
              key={warning.title}
              className="rounded-lg border border-[#FDE68A] bg-white p-4"
            >
              <h4 className="text-xs font-bold text-[#0F172A]">
                {warning.title}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                {warning.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
