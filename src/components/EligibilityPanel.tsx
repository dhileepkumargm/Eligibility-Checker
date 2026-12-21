import React from 'react';
import { Check, Link2, RotateCcw, SlidersHorizontal, Users } from 'lucide-react';
import { DEMO_PRESETS } from '../data/schemes';
import type { Translations } from '../data/translations';
import type {
  Domicile,
  EducationLevel,
  Gender,
  IncomeBracket,
  Language,
  MarksBand,
  ParentOccupation,
  ResidentialStatus,
  SocialCategory,
  UserProfile,
} from '../types/scheme';

interface EligibilityPanelProps {
  profile: UserProfile;
  activePresetId: string | null;
  language: Language;
  copiedShareLink: boolean;
  t: Translations;
  onChangeField: <K extends keyof UserProfile>(
    key: K,
    value: UserProfile[K]
  ) => void;
  onApplyPreset: (presetId: string, profile: UserProfile) => void;
  onReset: () => void;
  onCopyShareLink: () => void;
  onCheckEligibility: () => void;
}

export const EligibilityPanel: React.FC<EligibilityPanelProps> = ({
  profile,
  activePresetId,
  language,
  copiedShareLink,
  t,
  onChangeField,
  onApplyPreset,
  onReset,
  onCopyShareLink,
  onCheckEligibility,
}) => {
  return (
    <section
      aria-labelledby="checker-heading"
      className="no-print rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-6"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-[#E2E8F0] pb-4">
        <div>
          <h2
            id="checker-heading"
            className="font-display text-lg font-bold text-[#0F172A]"
          >
            {t.checkerTitle}
          </h2>
          <p className="mt-0.5 text-sm text-[#475569]">{t.checkerSubtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onCopyShareLink}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-medium text-[#0F172A] hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0077E6]"
          >
            {copiedShareLink ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#059669]" aria-hidden="true" />
                <span className="text-[#059669]">{t.shareLinkCopied}</span>
              </>
            ) : (
              <>
                <Link2 className="h-3.5 w-3.5 text-[#0077E6]" aria-hidden="true" />
                <span>{t.shareLinkBtn}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onReset}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-medium text-[#475569] hover:bg-slate-50 hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0077E6]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.resetBtn}</span>
          </button>

          <button
            type="button"
            onClick={onCheckEligibility}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#0077E6] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0066CC] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0077E6]"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.checkEligibilityBtn}</span>
          </button>
        </div>
      </div>

      {/* Quick Demo Profiles Bar */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569]">
          <Users className="h-3.5 w-3.5 text-[#0077E6]" aria-hidden="true" />
          {t.quickDemosLabel}
        </span>
        {DEMO_PRESETS.map((preset) => {
          const isActive = activePresetId === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => onApplyPreset(preset.id, preset.profile)}
              aria-pressed={isActive}
              className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0077E6] ${
                isActive
                  ? 'border-[#0077E6] bg-[#0077E6]/8 text-[#0077E6]'
                  : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] hover:border-slate-300 hover:bg-slate-100'
              }`}
            >
              {preset.label[language]}
            </button>
          );
        })}
      </div>

      {/* Core 6-Field Form Grid */}
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <label
            htmlFor="field-education"
            className="block text-xs font-semibold text-[#0F172A] mb-1.5"
          >
            {t.fields.educationLevel}
          </label>
          <select
            id="field-education"
            value={profile.educationLevel}
            onChange={(e) =>
              onChangeField('educationLevel', e.target.value as EducationLevel)
            }
            className="w-full min-h-[42px] rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-[#0077E6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0077E6]/20"
          >
            {(Object.keys(t.educationOptions) as Array<EducationLevel>).map(
              (key) => (
                <option key={key} value={key}>
                  {t.educationOptions[key]}
                </option>
              )
            )}
          </select>
        </div>

        <div>
          <label
            htmlFor="field-category"
            className="block text-xs font-semibold text-[#0F172A] mb-1.5"
          >
            {t.fields.category}
          </label>
          <select
            id="field-category"
            value={profile.category}
            onChange={(e) =>
              onChangeField('category', e.target.value as SocialCategory)
            }
            className="w-full min-h-[42px] rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-[#0077E6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0077E6]/20"
          >
            {(Object.keys(t.categoryOptions) as Array<SocialCategory>).map(
              (key) => (
                <option key={key} value={key}>
                  {t.categoryOptions[key]}
                </option>
              )
            )}
          </select>
        </div>

        <div>
          <label
            htmlFor="field-income"
            className="block text-xs font-semibold text-[#0F172A] mb-1.5"
          >
            {t.fields.incomeBracket}
          </label>
          <select
            id="field-income"
            value={profile.incomeBracket}
            onChange={(e) =>
              onChangeField('incomeBracket', e.target.value as IncomeBracket)
            }
            className="w-full min-h-[42px] rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-[#0077E6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0077E6]/20"
          >
            {(Object.keys(t.incomeOptions) as Array<IncomeBracket>).map(
              (key) => (
                <option key={key} value={key}>
                  {t.incomeOptions[key]}
                </option>
              )
            )}
          </select>
        </div>

        <div>
          <label
            htmlFor="field-gender"
            className="block text-xs font-semibold text-[#0F172A] mb-1.5"
          >
            {t.fields.gender}
          </label>
          <select
            id="field-gender"
            value={profile.gender}
            onChange={(e) => onChangeField('gender', e.target.value as Gender)}
            className="w-full min-h-[42px] rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-[#0077E6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0077E6]/20"
          >
            {(Object.keys(t.genderOptions) as Array<Gender>).map((key) => (
              <option key={key} value={key}>
                {t.genderOptions[key]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="field-residential"
            className="block text-xs font-semibold text-[#0F172A] mb-1.5"
          >
            {t.fields.residentialStatus}
          </label>
          <select
            id="field-residential"
            value={profile.residentialStatus}
            onChange={(e) =>
              onChangeField(
                'residentialStatus',
                e.target.value as ResidentialStatus
              )
            }
            className="w-full min-h-[42px] rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-[#0077E6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0077E6]/20"
          >
            {(
              Object.keys(t.residentialOptions) as Array<ResidentialStatus>
            ).map((key) => (
              <option key={key} value={key}>
                {t.residentialOptions[key]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="field-domicile"
            className="block text-xs font-semibold text-[#0F172A] mb-1.5"
          >
            {t.fields.domicile}
          </label>
          <select
            id="field-domicile"
            value={profile.domicile}
            onChange={(e) =>
              onChangeField('domicile', e.target.value as Domicile)
            }
            className="w-full min-h-[42px] rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-[#0077E6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0077E6]/20"
          >
            {(Object.keys(t.domicileOptions) as Array<Domicile>).map((key) => (
              <option key={key} value={key}>
                {t.domicileOptions[key]}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Optional Precision Refinements */}
      <div className="mt-5 border-t border-[#E2E8F0] pt-4">
        <p className="text-xs font-semibold text-[#475569] mb-3">
          {t.refinementsHeading}
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 items-end">
          <div>
            <label
              htmlFor="field-marks"
              className="block text-xs font-semibold text-[#0F172A] mb-1.5"
            >
              {t.fields.previousMarksBand}
            </label>
            <select
              id="field-marks"
              value={profile.previousMarksBand}
              onChange={(e) =>
                onChangeField('previousMarksBand', e.target.value as MarksBand)
              }
              className="w-full min-h-[42px] rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-[#0077E6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0077E6]/20"
            >
              {(Object.keys(t.marksOptions) as Array<MarksBand>).map((key) => (
                <option key={key} value={key}>
                  {t.marksOptions[key]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="field-occupation"
              className="block text-xs font-semibold text-[#0F172A] mb-1.5"
            >
              {t.fields.parentOccupation}
            </label>
            <select
              id="field-occupation"
              value={profile.parentOccupation}
              onChange={(e) =>
                onChangeField(
                  'parentOccupation',
                  e.target.value as ParentOccupation
                )
              }
              className="w-full min-h-[42px] rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-[#0077E6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0077E6]/20"
            >
              {(
                Object.keys(t.occupationOptions) as Array<ParentOccupation>
              ).map((key) => (
                <option key={key} value={key}>
                  {t.occupationOptions[key]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="flex min-h-[42px] cursor-pointer items-center gap-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-[#0F172A] hover:bg-slate-100 transition-colors select-none">
              <input
                type="checkbox"
                checked={profile.hasDisabilityPwD}
                onChange={(e) =>
                  onChangeField('hasDisabilityPwD', e.target.checked)
                }
                className="h-4 w-4 rounded border-slate-300 text-[#0077E6] focus:ring-[#0077E6]"
              />
              <span>{t.pwdToggleLabel}</span>
            </label>
          </div>
        </div>
      </div>
    </section>
  );
};
