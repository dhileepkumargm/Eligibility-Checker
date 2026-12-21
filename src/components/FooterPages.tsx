import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  FileText,
  GraduationCap,
  Lock,
  Mail,
  Send,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import type { PageTranslations } from '../data/pages';
import type { AppView } from '../types/scheme';
import {
  createSubmissionRefId,
  validateContactForm,
  type ContactValidationResult,
} from '../utils/contactValidation';

interface FooterPagesProps {
  view: Exclude<AppView, 'checker' | 'guides'>;
  pageT: PageTranslations;
  onBackToChecker: () => void;
  onClearBrowserData: () => void;
}

export const FooterPages: React.FC<FooterPagesProps> = ({
  view,
  pageT,
  onBackToChecker,
  onClearBrowserData,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(pageT.contact.topics[0].value);
  const [schemeName, setSchemeName] = useState('');
  const [details, setDetails] = useState('');
  const [errors, setErrors] = useState<ContactValidationResult['errors']>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [storageCleared, setStorageCleared] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateContactForm({
      name,
      email,
      topic,
      schemeName,
      details,
    });
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setSubmittedRef(createSubmissionRefId());
  };

  const handleResetContact = () => {
    setName('');
    setEmail('');
    setSchemeName('');
    setDetails('');
    setErrors({});
    setSubmittedRef(null);
  };

  return (
    <div className="space-y-6" data-testid={`footer-page-${view}`}>
      {/* Shared Back Button Bar */}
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

      {/* ABOUT US */}
      {view === 'about' && (
        <div className="space-y-6">
          <section className="rounded-2xl border border-[#E3E8EE] bg-white p-6 sm:p-8 shadow-[0_1px_2px_rgba(10,37,64,0.04)]">
            <p className="text-xs font-semibold text-[#0077E6]">
              {pageT.about.eyebrow}
            </p>
            <h1 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0A2540] text-balance">
              {pageT.about.title}
            </h1>
            <p className="mt-2.5 max-w-3xl text-sm sm:text-base leading-relaxed text-[#425466] text-pretty">
              {pageT.about.subtitle}
            </p>
          </section>

          {/* Academic Metadata Banner */}
          <section className="rounded-2xl border border-[#1E3A5F] bg-[#0A2540] p-6 sm:p-8 text-white">
            <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#5AD1FF]">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <span>{pageT.about.courseCardTitle}</span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="rounded-xl border border-[#1E3A5F] bg-[#0F2F4F] p-4">
                <div className="text-xs text-[#93C5FD]">
                  {pageT.about.courseCodeLabel}
                </div>
                <div className="mt-1 font-display text-sm sm:text-base font-bold text-white">
                  {pageT.about.courseCodeValue}
                </div>
              </div>
              <div className="rounded-xl border border-[#1E3A5F] bg-[#0F2F4F] p-4">
                <div className="text-xs text-[#93C5FD]">
                  {pageT.about.sdgLabel}
                </div>
                <div className="mt-1 font-display text-sm sm:text-base font-bold text-white">
                  {pageT.about.sdgValue}
                </div>
              </div>
              <div className="rounded-xl border border-[#1E3A5F] bg-[#0F2F4F] p-4">
                <div className="text-xs text-[#93C5FD]">
                  {pageT.about.institutionLabel}
                </div>
                <div className="mt-1 font-display text-sm sm:text-base font-bold text-white">
                  {pageT.about.institutionValue}
                </div>
              </div>
            </div>
          </section>

          {/* Mission & Pillars */}
          <section className="rounded-2xl border border-[#E3E8EE] bg-white p-6 sm:p-8 shadow-[0_1px_2px_rgba(10,37,64,0.04)]">
            <h2 className="font-display text-xl font-bold text-[#0A2540]">
              {pageT.about.missionHeading}
            </h2>
            <p className="mt-2 max-w-4xl text-sm sm:text-base leading-relaxed text-[#425466]">
              {pageT.about.missionBody}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {pageT.about.pillars.map((pillar) => (
                <div
                  key={pillar.code}
                  className="rounded-xl border border-[#E3E8EE] bg-[#F6F9FC] p-5"
                >
                  <div className="font-mono text-xs font-semibold text-[#0077E6] tabular-nums">
                    {pillar.code}
                  </div>
                  <h3 className="mt-1.5 font-display text-base font-bold text-[#0A2540]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#425466]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Team Members */}
          <section className="rounded-2xl border border-[#E3E8EE] bg-white p-6 sm:p-8 shadow-[0_1px_2px_rgba(10,37,64,0.04)]">
            <h2 className="font-display text-xl font-bold text-[#0A2540]">
              {pageT.about.teamHeading}
            </h2>
            <p className="mt-1 text-sm text-[#425466]">
              {pageT.about.teamSubtitle}
            </p>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
              {pageT.about.teamMembers.map((member) => (
                <div
                  key={member.code}
                  className="rounded-xl border border-[#E3E8EE] bg-[#F6F9FC] p-5"
                >
                  <div className="font-mono text-xs font-bold text-[#0077E6] tabular-nums">
                    {member.code}
                  </div>
                  <h3 className="mt-1.5 font-display text-base font-bold text-[#0A2540]">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#425466]">
                    {member.role}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* CONTACT US */}
      {view === 'contact' && (
        <div className="space-y-6">
          <section className="rounded-2xl border border-[#E3E8EE] bg-white p-6 sm:p-8 shadow-[0_1px_2px_rgba(10,37,64,0.04)]">
            <p className="text-xs font-semibold text-[#0077E6]">
              {pageT.contact.eyebrow}
            </p>
            <h1 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0A2540] text-balance">
              {pageT.contact.title}
            </h1>
            <p className="mt-2.5 max-w-3xl text-sm sm:text-base leading-relaxed text-[#425466] text-pretty">
              {pageT.contact.subtitle}
            </p>
          </section>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
            {/* Form Column */}
            <section className="lg:col-span-3 rounded-2xl border border-[#E3E8EE] bg-white p-6 sm:p-8 shadow-[0_1px_2px_rgba(10,37,64,0.04)]">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0077E6]">
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{pageT.contact.formTitle}</span>
              </div>
              <p className="mt-1.5 text-sm text-[#425466]">
                {pageT.contact.formSubtitle}
              </p>

              {submittedRef ? (
                <div
                  data-testid="contact-confirmation"
                  className="mt-6 rounded-xl border border-[#A7F3D0] bg-[#ECFDF5]/60 p-6 space-y-4"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#059669]"
                      aria-hidden="true"
                    />
                    <div>
                      <h2 className="font-display text-base font-bold text-[#0A2540]">
                        {pageT.contact.confirmationTitle}
                      </h2>
                      <p className="mt-1 text-xs font-mono font-semibold text-[#047857] tabular-nums">
                        {pageT.contact.confirmationRefLabel}: {submittedRef}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#425466]">
                        {pageT.contact.confirmationBody}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleResetContact}
                    className="inline-flex cursor-pointer items-center rounded-lg border border-[#E3E8EE] bg-white px-4 py-2 text-xs font-semibold text-[#0A2540] hover:bg-slate-50 transition-colors"
                  >
                    {pageT.contact.submitAnotherBtn}
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleContactSubmit}
                  noValidate
                  className="mt-6 space-y-4"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[#0A2540] mb-1.5"
                      >
                        {pageT.contact.fields.nameLabel} *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={pageT.contact.fields.namePlaceholder}
                        className="w-full min-h-[42px] rounded-lg border border-[#E3E8EE] bg-[#F6F9FC] px-3 py-2 text-sm text-[#0A2540] focus:border-[#0077E6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0077E6]/20"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs font-medium text-[#DC2626]">
                          {pageT.validation[errors.name]}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[#0A2540] mb-1.5"
                      >
                        {pageT.contact.fields.emailLabel}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={pageT.contact.fields.emailPlaceholder}
                        className="w-full min-h-[42px] rounded-lg border border-[#E3E8EE] bg-[#F6F9FC] px-3 py-2 text-sm text-[#0A2540] focus:border-[#0077E6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0077E6]/20"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs font-medium text-[#DC2626]">
                          {pageT.validation[errors.email]}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-topic"
                        className="block text-xs font-semibold text-[#0A2540] mb-1.5"
                      >
                        {pageT.contact.fields.topicLabel}
                      </label>
                      <select
                        id="contact-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="w-full min-h-[42px] rounded-lg border border-[#E3E8EE] bg-[#F6F9FC] px-3 py-2 text-sm text-[#0A2540] focus:border-[#0077E6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0077E6]/20"
                      >
                        {pageT.contact.topics.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-scheme"
                        className="block text-xs font-semibold text-[#0A2540] mb-1.5"
                      >
                        {pageT.contact.fields.schemeLabel}
                      </label>
                      <input
                        id="contact-scheme"
                        type="text"
                        value={schemeName}
                        onChange={(e) => setSchemeName(e.target.value)}
                        placeholder={pageT.contact.fields.schemePlaceholder}
                        className="w-full min-h-[42px] rounded-lg border border-[#E3E8EE] bg-[#F6F9FC] px-3 py-2 text-sm text-[#0A2540] focus:border-[#0077E6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0077E6]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-details"
                      className="block text-xs font-semibold text-[#0A2540] mb-1.5"
                    >
                      {pageT.contact.fields.detailsLabel} *
                    </label>
                    <textarea
                      id="contact-details"
                      rows={4}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder={pageT.contact.fields.detailsPlaceholder}
                      className="w-full rounded-lg border border-[#E3E8EE] bg-[#F6F9FC] px-3 py-2.5 text-sm text-[#0A2540] focus:border-[#0077E6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0077E6]/20"
                    />
                    {errors.details && (
                      <p className="mt-1 text-xs font-medium text-[#DC2626]">
                        {pageT.validation[errors.details]}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    data-testid="contact-submit-btn"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#0077E6] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0066CC] active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0077E6]"
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{pageT.contact.submitBtn}</span>
                  </button>
                </form>
              )}
            </section>

            {/* Official Portals Column */}
            <aside className="lg:col-span-2 rounded-2xl border border-[#E3E8EE] bg-white p-6 sm:p-8 shadow-[0_1px_2px_rgba(10,37,64,0.04)] flex flex-col justify-between">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0A2540]">
                  {pageT.contact.portalsTitle}
                </h2>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#425466]">
                  {pageT.contact.portalsSubtitle}
                </p>

                <div className="mt-5 space-y-3">
                  {pageT.contact.officialPortals.map((portal) => (
                    <a
                      key={portal.id}
                      href={portal.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block rounded-xl border border-[#E3E8EE] bg-[#F6F9FC] p-4 hover:border-[#0077E6] hover:bg-[#EFF6FF]/40 transition-colors focus-visible:outline-2 focus-visible:outline-[#0077E6]"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="font-display text-sm font-bold text-[#0A2540] group-hover:text-[#0077E6]">
                          {portal.title}
                        </div>
                        <ExternalLink
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#5C6B80] group-hover:text-[#0077E6]"
                          aria-hidden="true"
                        />
                      </div>
                      <div className="mt-1 font-mono text-[11px] font-medium text-[#0077E6]">
                        {portal.domain}
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#425466]">
                        {portal.description}
                      </p>
                    </a>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      )}

      {/* DISCLAIMER */}
      {view === 'disclaimer' && (
        <div className="space-y-6">
          <section className="rounded-2xl border border-[#E3E8EE] bg-white p-6 sm:p-8 shadow-[0_1px_2px_rgba(10,37,64,0.04)]">
            <p className="text-xs font-semibold text-[#0077E6]">
              {pageT.disclaimer.eyebrow}
            </p>
            <h1 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0A2540]">
              {pageT.disclaimer.title}
            </h1>
            <p className="mt-2 max-w-3xl text-sm sm:text-base leading-relaxed text-[#425466]">
              {pageT.disclaimer.subtitle}
            </p>
          </section>

          <section className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB]/70 p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <ShieldAlert
                className="mt-0.5 h-5 w-5 shrink-0 text-[#D97706]"
                aria-hidden="true"
              />
              <div>
                <h2 className="font-display text-lg font-bold text-[#92400E]">
                  {pageT.disclaimer.highlightTitle}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#78350F]">
                  {pageT.disclaimer.highlightBody}
                </p>
              </div>
            </div>
          </section>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {pageT.disclaimer.cards.map((card) => (
              <article
                key={card.code}
                className="rounded-2xl border border-[#E3E8EE] bg-white p-6 shadow-[0_1px_2px_rgba(10,37,64,0.04)]"
              >
                <div className="font-mono text-xs font-semibold text-[#0077E6] tabular-nums">
                  {card.code}
                </div>
                <h3 className="mt-2 font-display text-base font-bold text-[#0A2540]">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#425466]">
                  {card.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* PRIVACY POLICY */}
      {view === 'privacy' && (
        <div className="space-y-6">
          <section className="rounded-2xl border border-[#E3E8EE] bg-white p-6 sm:p-8 shadow-[0_1px_2px_rgba(10,37,64,0.04)]">
            <p className="text-xs font-semibold text-[#0077E6]">
              {pageT.privacy.eyebrow}
            </p>
            <h1 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0A2540]">
              {pageT.privacy.title}
            </h1>
            <p className="mt-2 max-w-3xl text-sm sm:text-base leading-relaxed text-[#425466]">
              {pageT.privacy.subtitle}
            </p>
          </section>

          <section className="rounded-2xl border border-[#A7F3D0] bg-[#ECFDF5]/60 p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <Lock
                className="mt-0.5 h-5 w-5 shrink-0 text-[#059669]"
                aria-hidden="true"
              />
              <div>
                <h2 className="font-display text-lg font-bold text-[#0A2540]">
                  {pageT.privacy.highlightTitle}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#425466]">
                  {pageT.privacy.highlightBody}
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-[#E3E8EE] bg-white p-6 sm:p-8 shadow-[0_1px_2px_rgba(10,37,64,0.04)]">
            <h2 className="font-display text-lg font-bold text-[#0A2540]">
              {pageT.privacy.storageTitle}
            </h2>
            <p className="mt-1 text-sm text-[#425466]">
              {pageT.privacy.storageSubtitle}
            </p>

            <div className="mt-5 divide-y divide-[#E3E8EE] rounded-xl border border-[#E3E8EE] bg-[#F6F9FC]">
              {pageT.privacy.storageItems.map((item) => (
                <div
                  key={item.keyName}
                  className="p-4 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                >
                  <code className="font-mono text-xs font-semibold text-[#0077E6] shrink-0">
                    {item.keyName}
                  </code>
                  <span className="text-xs sm:text-sm text-[#425466]">
                    {item.purpose}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onClearBrowserData();
                  setStorageCleared(true);
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#E3E8EE] bg-white px-4 py-2 text-xs font-semibold text-[#0A2540] hover:bg-slate-50 transition-colors whitespace-nowrap"
              >
                <Trash2 className="h-3.5 w-3.5 text-[#DC2626]" aria-hidden="true" />
                <span>{pageT.privacy.clearStorageBtn}</span>
              </button>
              {storageCleared && (
                <span className="text-xs font-semibold text-[#059669]">
                  {pageT.privacy.clearedMessage}
                </span>
              )}
            </div>
          </section>
        </div>
      )}

      {/* TERMS & CONDITIONS */}
      {view === 'terms' && (
        <div className="space-y-6">
          <section className="rounded-2xl border border-[#E3E8EE] bg-white p-6 sm:p-8 shadow-[0_1px_2px_rgba(10,37,64,0.04)]">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#0077E6]">
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{pageT.terms.eyebrow}</span>
            </div>
            <h1 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0A2540]">
              {pageT.terms.title}
            </h1>
            <p className="mt-2 max-w-3xl text-sm sm:text-base leading-relaxed text-[#425466]">
              {pageT.terms.subtitle}
            </p>
          </section>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {pageT.terms.points.map((point) => (
              <article
                key={point.number}
                className="rounded-2xl border border-[#E3E8EE] bg-white p-6 shadow-[0_1px_2px_rgba(10,37,64,0.04)]"
              >
                <div className="font-mono text-xs font-semibold text-[#0077E6] tabular-nums">
                  {point.number}
                </div>
                <h2 className="mt-2 font-display text-base sm:text-lg font-bold text-[#0A2540]">
                  {point.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#425466]">
                  {point.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
