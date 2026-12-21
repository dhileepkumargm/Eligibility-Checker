import React from 'react';
import type { Translations } from '../data/translations';
import type {
  ApplicationStatus,
  Language,
  SchemeEvaluation,
  UserProfile,
} from '../types/scheme';

interface PrintSummaryProps {
  profile: UserProfile;
  evaluations: SchemeEvaluation[];
  checkedDocs: Record<string, boolean>;
  savedSchemes: Record<string, ApplicationStatus>;
  language: Language;
  t: Translations;
}

export const PrintSummary: React.FC<PrintSummaryProps> = ({
  profile,
  evaluations,
  checkedDocs,
  savedSchemes,
  language,
  t,
}) => {
  const matched = evaluations.filter((e) => e.isMatched);
  const generatedDate = new Date().toLocaleDateString(
    language === 'kn' ? 'kn-IN' : 'en-IN',
    { year: 'numeric', month: 'short', day: 'numeric' }
  );

  return (
    <section
      aria-label="Printable Eligibility Summary"
      className="print-only hidden bg-white text-[#0F172A]"
    >
      <div className="border-b border-[#E2E8F0] pb-4">
        <h1 className="font-display text-xl font-bold">{t.printTitle}</h1>
        <p className="mt-1 text-xs text-[#475569]">
          {t.printGeneratedOn}: {generatedDate}
        </p>
      </div>

      {/* Entered Profile */}
      <div className="mt-4 rounded-lg border border-[#E2E8F0] p-4">
        <h2 className="text-sm font-bold">{t.printProfileSection}</h2>
        <div className="mt-2 grid grid-cols-3 gap-3 text-xs">
          <div>
            <span className="text-[#475569]">{t.fields.educationLevel}: </span>
            <strong>{t.educationOptions[profile.educationLevel]}</strong>
          </div>
          <div>
            <span className="text-[#475569]">{t.fields.category}: </span>
            <strong>{t.categoryOptions[profile.category]}</strong>
          </div>
          <div>
            <span className="text-[#475569]">{t.fields.incomeBracket}: </span>
            <strong>{t.incomeOptions[profile.incomeBracket]}</strong>
          </div>
          <div>
            <span className="text-[#475569]">{t.fields.gender}: </span>
            <strong>{t.genderOptions[profile.gender]}</strong>
          </div>
          <div>
            <span className="text-[#475569]">{t.fields.residentialStatus}: </span>
            <strong>{t.residentialOptions[profile.residentialStatus]}</strong>
          </div>
          <div>
            <span className="text-[#475569]">{t.fields.domicile}: </span>
            <strong>{t.domicileOptions[profile.domicile]}</strong>
          </div>
          <div>
            <span className="text-[#475569]">{t.fields.previousMarksBand}: </span>
            <strong>{t.marksOptions[profile.previousMarksBand]}</strong>
          </div>
          <div>
            <span className="text-[#475569]">{t.fields.parentOccupation}: </span>
            <strong>{t.occupationOptions[profile.parentOccupation]}</strong>
          </div>
          <div>
            <span className="text-[#475569]">{t.fields.hasDisabilityPwD}: </span>
            <strong>{profile.hasDisabilityPwD ? 'PwD ≥ 40%' : 'No'}</strong>
          </div>
        </div>
      </div>

      {/* Matched Schemes */}
      <div className="mt-5">
        <h2 className="text-sm font-bold mb-3">
          {t.printMatchedSection} ({matched.length})
        </h2>

        {matched.length === 0 ? (
          <p className="text-xs text-[#475569]">{t.printNoMatches}</p>
        ) : (
          <div className="space-y-3">
            {matched.map((item) => {
              const missingDocs = item.scheme.requiredDocuments.filter(
                (doc) => !checkedDocs[doc.id]
              );
              const savedStatus = savedSchemes[item.scheme.id];
              return (
                <div
                  key={item.scheme.id}
                  className="break-inside-avoid rounded-lg border border-[#E2E8F0] p-3"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-xs font-bold">
                      {item.scheme.title[language]}
                    </h3>
                    <span className="text-[11px] font-medium text-[#475569]">
                      {t.portalTabs[item.scheme.portalType]} ·{' '}
                      {item.scheme.deadline[language]}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-[#059669] font-semibold">
                    {item.effectiveBenefitText[language]}
                    {savedStatus
                      ? ` · [${t.applicationStatuses[savedStatus]}]`
                      : ''}
                  </p>
                  <p className="mt-1 text-[11px] text-[#0077E6]">
                    {item.scheme.officialUrl}
                  </p>
                  <p className="mt-1 text-[11px] text-[#475569]">
                    <strong>{t.printMissingDocsLabel}: </strong>
                    {missingDocs.length === 0
                      ? t.printAllDocsReady
                      : missingDocs.map((d) => d.label[language]).join(', ')}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <p className="mt-6 border-t border-[#E2E8F0] pt-3 text-[11px] text-[#475569]">
        {t.printDisclaimer}
      </p>
    </section>
  );
};
