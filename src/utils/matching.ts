import type {
  ApplicationStatus,
  DeadlineUrgency,
  Domicile,
  EducationLevel,
  Gender,
  IncomeBracket,
  LocalizedText,
  MarksBand,
  MatchReason,
  ParentOccupation,
  PortalType,
  ResidentialStatus,
  Scheme,
  SchemeEvaluation,
  SocialCategory,
  SortOrder,
  SummaryStats,
  UserProfile,
} from '../types/scheme';

export const INCOME_BRACKET_BOUNDS: Record<
  IncomeBracket,
  { minLakhs: number; maxLakhs: number | null; label: LocalizedText }
> = {
  below_1: {
    minLakhs: 0,
    maxLakhs: 1.0,
    label: { en: 'Income < ₹1L', kn: 'ಆದಾಯ < ₹1 ಲಕ್ಷ' },
  },
  '1_to_2.5': {
    minLakhs: 1.0,
    maxLakhs: 2.5,
    label: { en: 'Income ≤ ₹2.5L', kn: 'ಆದಾಯ ≤ ₹2.5 ಲಕ್ಷ' },
  },
  '2.5_to_5': {
    minLakhs: 2.5,
    maxLakhs: 5.0,
    label: { en: 'Income ₹2.5L–₹5L', kn: 'ಆದಾಯ ₹2.5–₹5 ಲಕ್ಷ' },
  },
  '5_to_8': {
    minLakhs: 5.0,
    maxLakhs: 8.0,
    label: { en: 'Income ₹5L–₹8L', kn: 'ಆದಾಯ ₹5–₹8 ಲಕ್ಷ' },
  },
  above_8: {
    minLakhs: 8.0,
    maxLakhs: null,
    label: { en: 'Income > ₹8L', kn: 'ಆದಾಯ > ₹8 ಲಕ್ಷ' },
  },
};

const EDUCATION_LABELS: Record<EducationLevel, LocalizedText> = {
  pre_matric: { en: 'Pre-Matric (1–10)', kn: 'ಮೆಟ್ರಿಕ್ ಪೂರ್ವ' },
  puc: { en: 'PUC (11–12)', kn: 'ಪಿಯುಸಿ (11–12)' },
  diploma: { en: 'Diploma / ITI', kn: 'ಡಿಪ್ಲೊಮಾ / ಐಟಿಐ' },
  ug: { en: 'UG / B.E.', kn: 'ಪದವಿ / ಬಿ.ಇ.' },
  pg: { en: 'Postgraduate', kn: 'ಸ್ನಾತಕೋತ್ತರ' },
};

const CATEGORY_LABELS: Record<SocialCategory, LocalizedText> = {
  sc: { en: 'SC Eligible', kn: 'SC ಅರ್ಹ' },
  st: { en: 'ST Eligible', kn: 'ST ಅರ್ಹ' },
  obc: { en: 'OBC Eligible', kn: 'OBC ಅರ್ಹ' },
  minority: { en: 'Minority Eligible', kn: 'ಅಲ್ಪಸಂಖ್ಯಾತ ಅರ್ಹ' },
  general: { en: 'General / EWS Eligible', kn: 'ಸಾಮಾನ್ಯ / EWS ಅರ್ಹ' },
};

const GENDER_LABELS: Record<Gender, LocalizedText> = {
  male: { en: 'Male Eligible', kn: 'ಪುರುಷ ಅರ್ಹ' },
  female: { en: 'Female Eligible', kn: 'ಮಹಿಳೆ ಅರ್ಹ' },
  other: { en: 'Other Gender Eligible', kn: 'ಇತರೆ ಲಿಂಗ ಅರ್ಹ' },
};

const RESIDENTIAL_LABELS: Record<ResidentialStatus, LocalizedText> = {
  day_scholar: { en: 'Day Scholar', kn: 'ಡೇ ಸ್ಕಾಲರ್' },
  hosteller: { en: 'Hosteller', kn: 'ಹಾಸ್ಟೆಲ್ ವಿದ್ಯಾರ್ಥಿ' },
};

const DOMICILE_LABELS: Record<Domicile, LocalizedText> = {
  karnataka: { en: 'Karnataka Domicile', kn: 'ಕರ್ನಾಟಕ ನಿವಾಸಿ' },
  other: { en: 'All-India Eligible', kn: 'ಅಖಿಲ ಭಾರತ ಅರ್ಹ' },
};

export function doesIncomeMatch(
  incomeBracket: IncomeBracket,
  maxIncomeLakhs: number | null
): boolean {
  if (maxIncomeLakhs === null) {
    return true;
  }
  const bounds = INCOME_BRACKET_BOUNDS[incomeBracket];
  if (bounds.maxLakhs === null) {
    return false;
  }
  if (bounds.maxLakhs <= maxIncomeLakhs) {
    return true;
  }
  if (bounds.minLakhs < maxIncomeLakhs) {
    return true;
  }
  return false;
}

export function doesMarksMatch(
  marksBand: MarksBand,
  minMarksPercent?: number
): boolean {
  if (!minMarksPercent) {
    return true;
  }
  if (marksBand === 'any') {
    return true;
  }
  if (marksBand === '80_plus') {
    return true;
  }
  if (marksBand === '60_to_79') {
    return minMarksPercent <= 60;
  }
  return false;
}

export function getDeadlineUrgency(
  deadlineIso: string | null,
  referenceDate: Date = new Date()
): DeadlineUrgency {
  if (!deadlineIso) {
    return { daysRemaining: null, isClosingSoon: false, isExpired: false };
  }
  const refUtc = Date.UTC(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate()
  );
  const [y, m, d] = deadlineIso.split('-').map(Number);
  const targetUtc = Date.UTC(y, m - 1, d);
  const daysRemaining = Math.round((targetUtc - refUtc) / (1000 * 60 * 60 * 24));
  return {
    daysRemaining,
    isClosingSoon: daysRemaining >= 0 && daysRemaining <= 30,
    isExpired: daysRemaining < 0,
  };
}

export function evaluateSchemeMatch(
  scheme: Scheme,
  profile: UserProfile,
  referenceDate: Date = new Date()
): SchemeEvaluation {
  const matchReasons: MatchReason[] = [];
  const mismatchReasons: MatchReason[] = [];

  // 1. Education level
  if (scheme.rules.educationLevels.includes(profile.educationLevel)) {
    matchReasons.push({
      key: 'education',
      label: EDUCATION_LABELS[profile.educationLevel],
    });
  } else {
    const allowedTextEn = scheme.rules.educationLevels
      .map((lvl) => EDUCATION_LABELS[lvl].en)
      .join(', ');
    const allowedTextKn = scheme.rules.educationLevels
      .map((lvl) => EDUCATION_LABELS[lvl].kn)
      .join(', ');
    mismatchReasons.push({
      key: 'education',
      label: {
        en: `Requires: ${allowedTextEn}`,
        kn: `ಅಗತ್ಯ ಶಿಕ್ಷಣ: ${allowedTextKn}`,
      },
    });
  }

  // 2. Category
  if (scheme.rules.categories.includes(profile.category)) {
    matchReasons.push({
      key: 'category',
      label: CATEGORY_LABELS[profile.category],
    });
  } else {
    const allowedCatEn = scheme.rules.categories
      .map((c) => c.toUpperCase())
      .join('/');
    mismatchReasons.push({
      key: 'category',
      label: {
        en: `Category: ${allowedCatEn} only`,
        kn: `ವರ್ಗ: ${allowedCatEn} ಮಾತ್ರ`,
      },
    });
  }

  // 3. Income
  const incomeOk = doesIncomeMatch(
    profile.incomeBracket,
    scheme.rules.maxIncomeLakhs
  );
  if (incomeOk) {
    if (scheme.rules.maxIncomeLakhs === null) {
      matchReasons.push({
        key: 'income',
        label: { en: 'No Income Cap', kn: 'ಆದಾಯ ಮಿತಿ ಇಲ್ಲ' },
      });
    } else {
      matchReasons.push({
        key: 'income',
        label: {
          en: `Income ≤ ₹${scheme.rules.maxIncomeLakhs}L`,
          kn: `ಆದಾಯ ≤ ₹${scheme.rules.maxIncomeLakhs} ಲಕ್ಷ`,
        },
      });
    }
  } else {
    mismatchReasons.push({
      key: 'income',
      label: {
        en: `Income cap ≤ ₹${scheme.rules.maxIncomeLakhs}L`,
        kn: `ಆದಾಯ ಮಿತಿ ≤ ₹${scheme.rules.maxIncomeLakhs} ಲಕ್ಷ`,
      },
    });
  }

  // 4. Gender
  if (scheme.rules.genders.includes(profile.gender)) {
    if (scheme.rules.genders.length < 3) {
      matchReasons.push({
        key: 'gender',
        label: GENDER_LABELS[profile.gender],
      });
    }
  } else {
    const allowedGenEn = scheme.rules.genders
      .map((g) => (g === 'female' ? 'Female' : g === 'male' ? 'Male' : 'Other'))
      .join('/');
    const allowedGenKn = scheme.rules.genders
      .map((g) => (g === 'female' ? 'ಮಹಿಳೆ' : g === 'male' ? 'ಪುರುಷ' : 'ಇತರೆ'))
      .join('/');
    mismatchReasons.push({
      key: 'gender',
      label: {
        en: `${allowedGenEn} applicants only`,
        kn: `${allowedGenKn} ಅರ್ಜಿದಾರರಿಗೆ ಮಾತ್ರ`,
      },
    });
  }

  // 5. Residential Status
  if (scheme.rules.residentialStatus.includes(profile.residentialStatus)) {
    if (
      scheme.rules.residentialStatus.length === 1 ||
      scheme.hostellerBenefitAmount
    ) {
      matchReasons.push({
        key: 'residential',
        label: RESIDENTIAL_LABELS[profile.residentialStatus],
      });
    }
  } else {
    mismatchReasons.push({
      key: 'residential',
      label: {
        en: 'For Day Scholars without Govt Hostel',
        kn: 'ಸರ್ಕಾರಿ ಹಾಸ್ಟೆಲ್ ಇಲ್ಲದ ಡೇ ಸ್ಕಾಲರ್‌ಗಳಿಗೆ ಮಾತ್ರ',
      },
    });
  }

  // 6. Domicile
  if (
    scheme.rules.domicileRequired === 'all' ||
    profile.domicile === scheme.rules.domicileRequired
  ) {
    matchReasons.push({
      key: 'domicile',
      label:
        scheme.rules.domicileRequired === 'karnataka'
          ? DOMICILE_LABELS.karnataka
          : DOMICILE_LABELS.other,
    });
  } else {
    mismatchReasons.push({
      key: 'domicile',
      label: {
        en: 'Karnataka domicile required',
        kn: 'ಕರ್ನಾಟಕ ನಿವಾಸಿ ಕಡ್ಡಾಯ',
      },
    });
  }

  // 7. Previous Marks Merit Threshold
  if (scheme.rules.minMarksPercent) {
    if (doesMarksMatch(profile.previousMarksBand, scheme.rules.minMarksPercent)) {
      if (profile.previousMarksBand !== 'any') {
        matchReasons.push({
          key: 'marks',
          label: {
            en: `Score ≥ ${scheme.rules.minMarksPercent}%`,
            kn: `ಅಂಕ ≥ ${scheme.rules.minMarksPercent}%`,
          },
        });
      }
    } else {
      mismatchReasons.push({
        key: 'marks',
        label: {
          en: `Requires ≥ ${scheme.rules.minMarksPercent}% marks`,
          kn: `ಕನಿಷ್ಠ ≥ ${scheme.rules.minMarksPercent}% ಅಂಕ ಅಗತ್ಯ`,
        },
      });
    }
  }

  // 8. PwD Requirement
  if (scheme.rules.requiresPwD) {
    if (profile.hasDisabilityPwD) {
      matchReasons.push({
        key: 'pwd',
        label: { en: 'PwD (≥ 40%) Eligible', kn: 'PwD (≥ 40%) ಅರ್ಹ' },
      });
    } else {
      mismatchReasons.push({
        key: 'pwd',
        label: {
          en: 'Requires PwD ≥ 40% UDID',
          kn: 'PwD ≥ 40% UDID ಕಡ್ಡಾಯ',
        },
      });
    }
  }

  // 9. Parent Occupation Requirement
  if (scheme.rules.requiresOccupation) {
    if (profile.parentOccupation === scheme.rules.requiresOccupation) {
      matchReasons.push({
        key: 'occupation',
        label:
          scheme.rules.requiresOccupation === 'construction_worker'
            ? { en: 'Construction Worker Card', kn: 'ಕಟ್ಟಡ ಕಾರ್ಮಿಕ ಕಾರ್ಡ್' }
            : { en: 'KLWB Worker Card', kn: 'KLWB ಕಾರ್ಮಿಕ ಕಾರ್ಡ್' },
      });
    } else {
      mismatchReasons.push({
        key: 'occupation',
        label:
          scheme.rules.requiresOccupation === 'construction_worker'
            ? {
                en: 'Requires KBOCWWB Worker Card',
                kn: 'KBOCWWB ಕಾರ್ಮಿಕ ಕಾರ್ಡ್ ಅಗತ್ಯ',
              }
            : {
                en: 'Requires KLWB Registered Parent',
                kn: 'KLWB ನೋಂದಾಯಿತ ಪೋಷಕರು ಅಗತ್ಯ',
              },
      });
    }
  }

  const isHostellerBenefit =
    profile.residentialStatus === 'hosteller' &&
    Boolean(scheme.hostellerBenefitAmount);

  return {
    scheme,
    isMatched: mismatchReasons.length === 0,
    matchReasons,
    mismatchReasons,
    effectiveBenefitText: isHostellerBenefit
      ? scheme.hostellerBenefitAmount!
      : scheme.benefitAmount,
    effectiveAnnualEstimateInr:
      profile.residentialStatus === 'hosteller' &&
      scheme.hostellerAnnualEstimateInr !== undefined
        ? scheme.hostellerAnnualEstimateInr
        : scheme.annualEstimateInr,
    urgency: getDeadlineUrgency(scheme.deadlineIso, referenceDate),
  };
}

export function evaluateAllSchemes(
  schemes: Scheme[],
  profile: UserProfile,
  referenceDate: Date = new Date()
): SchemeEvaluation[] {
  return schemes
    .map((scheme) => evaluateSchemeMatch(scheme, profile, referenceDate))
    .sort((a, b) => {
      if (a.isMatched !== b.isMatched) {
        return a.isMatched ? -1 : 1;
      }
      return b.effectiveAnnualEstimateInr - a.effectiveAnnualEstimateInr;
    });
}

export function filterAndSortEvaluations(
  evaluations: SchemeEvaluation[],
  options: {
    portalFilter: 'All' | PortalType;
    searchQuery: string;
    showAllSchemes: boolean;
    savedOnly: boolean;
    sortOrder: SortOrder;
    savedSchemes: Record<string, ApplicationStatus>;
  }
): SchemeEvaluation[] {
  const q = options.searchQuery.trim().toLowerCase();
  const filtered = evaluations.filter((item) => {
    if (!options.showAllSchemes && !item.isMatched) {
      return false;
    }
    if (options.savedOnly && !options.savedSchemes[item.scheme.id]) {
      return false;
    }
    if (
      options.portalFilter !== 'All' &&
      item.scheme.portalType !== options.portalFilter
    ) {
      return false;
    }
    if (q.length > 0) {
      const haystack = [
        item.scheme.title.en,
        item.scheme.title.kn,
        item.scheme.shortDescription.en,
        item.scheme.shortDescription.kn,
        item.scheme.department.en,
        item.scheme.department.kn,
        item.scheme.portalType,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q)) {
        return false;
      }
    }
    return true;
  });

  return [...filtered].sort((a, b) => {
    if (a.isMatched !== b.isMatched) {
      return a.isMatched ? -1 : 1;
    }
    if (options.sortOrder === 'saved') {
      const aSaved = Boolean(options.savedSchemes[a.scheme.id]);
      const bSaved = Boolean(options.savedSchemes[b.scheme.id]);
      if (aSaved !== bSaved) {
        return aSaved ? -1 : 1;
      }
    }
    if (options.sortOrder === 'deadline') {
      const getDeadlineRank = (days: number | null): number => {
        if (days === null) return 9999; // rolling
        if (days < 0) return 20000 + Math.abs(days); // closed / check extension after active & rolling
        return days;
      };
      const aRank = getDeadlineRank(a.urgency.daysRemaining);
      const bRank = getDeadlineRank(b.urgency.daysRemaining);
      if (aRank !== bRank) {
        return aRank - bRank;
      }
    }
    return b.effectiveAnnualEstimateInr - a.effectiveAnnualEstimateInr;
  });
}

// Keep backward-compatible signature alias for concise usage
export function filterEvaluations(
  evaluations: SchemeEvaluation[],
  options: {
    portalFilter: 'All' | PortalType;
    searchQuery: string;
    showAllSchemes: boolean;
  }
): SchemeEvaluation[] {
  return filterAndSortEvaluations(evaluations, {
    ...options,
    savedOnly: false,
    sortOrder: 'benefit',
    savedSchemes: {},
  });
}

export function calculateSummaryStats(
  evaluations: SchemeEvaluation[]
): SummaryStats {
  const portalCounts: Record<'All' | PortalType, number> = {
    All: 0,
    'Karnataka SSP': 0,
    'National Portal (NSP)': 0,
    'Seva Sindhu / Welfare': 0,
  };

  let matchedCount = 0;
  let maxAnnualSupportInr = 0;
  let closingSoonCount = 0;

  for (const item of evaluations) {
    if (item.isMatched) {
      matchedCount += 1;
      portalCounts.All += 1;
      portalCounts[item.scheme.portalType] += 1;
      if (item.urgency.isClosingSoon) {
        closingSoonCount += 1;
      }
      if (item.effectiveAnnualEstimateInr > maxAnnualSupportInr) {
        maxAnnualSupportInr = item.effectiveAnnualEstimateInr;
      }
    }
  }

  return {
    matchedCount,
    totalCount: evaluations.length,
    maxAnnualSupportInr,
    closingSoonCount,
    portalCounts,
  };
}

export function getDocumentProgress(
  scheme: Scheme,
  checkedDocIds: Record<string, boolean>
): { ready: number; total: number; percent: number } {
  const total = scheme.requiredDocuments.length;
  if (total === 0) {
    return { ready: 0, total: 0, percent: 100 };
  }
  const ready = scheme.requiredDocuments.reduce(
    (acc, doc) => acc + (checkedDocIds[doc.id] ? 1 : 0),
    0
  );
  const percent = Math.round((ready / total) * 100);
  return { ready, total, percent };
}

export function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

const VALID_EDU: EducationLevel[] = ['pre_matric', 'puc', 'diploma', 'ug', 'pg'];
const VALID_CAT: SocialCategory[] = ['sc', 'st', 'obc', 'minority', 'general'];
const VALID_INC: IncomeBracket[] = ['below_1', '1_to_2.5', '2.5_to_5', '5_to_8', 'above_8'];
const VALID_GEN: Gender[] = ['male', 'female', 'other'];
const VALID_RES: ResidentialStatus[] = ['day_scholar', 'hosteller'];
const VALID_DOM: Domicile[] = ['karnataka', 'other'];
const VALID_MARKS: MarksBand[] = ['any', 'below_60', '60_to_79', '80_plus'];
const VALID_OCC: ParentOccupation[] = [
  'general',
  'construction_worker',
  'labour_welfare',
];

export function serializeProfileToQuery(
  profile: UserProfile,
  lang: 'en' | 'kn'
): string {
  const params = new URLSearchParams({
    edu: profile.educationLevel,
    cat: profile.category,
    inc: profile.incomeBracket,
    gen: profile.gender,
    res: profile.residentialStatus,
    dom: profile.domicile,
    marks: profile.previousMarksBand,
    pwd: profile.hasDisabilityPwD ? '1' : '0',
    occ: profile.parentOccupation,
    lang,
  });
  return params.toString();
}

export function parseProfileFromQuery(
  search: string,
  fallback: UserProfile
): { profile: UserProfile; lang: 'en' | 'kn' | null; hasParams: boolean } {
  const params = new URLSearchParams(search);
  const hasParams = params.has('edu') || params.has('cat') || params.has('inc');
  const edu = params.get('edu') as EducationLevel | null;
  const cat = params.get('cat') as SocialCategory | null;
  const inc = params.get('inc') as IncomeBracket | null;
  const gen = params.get('gen') as Gender | null;
  const res = params.get('res') as ResidentialStatus | null;
  const dom = params.get('dom') as Domicile | null;
  const marks = params.get('marks') as MarksBand | null;
  const pwd = params.get('pwd');
  const occ = params.get('occ') as ParentOccupation | null;
  const langParam = params.get('lang');

  return {
    hasParams,
    lang: langParam === 'kn' ? 'kn' : langParam === 'en' ? 'en' : null,
    profile: {
      educationLevel: edu && VALID_EDU.includes(edu) ? edu : fallback.educationLevel,
      category: cat && VALID_CAT.includes(cat) ? cat : fallback.category,
      incomeBracket: inc && VALID_INC.includes(inc) ? inc : fallback.incomeBracket,
      gender: gen && VALID_GEN.includes(gen) ? gen : fallback.gender,
      residentialStatus: res && VALID_RES.includes(res) ? res : fallback.residentialStatus,
      domicile: dom && VALID_DOM.includes(dom) ? dom : fallback.domicile,
      previousMarksBand:
        marks && VALID_MARKS.includes(marks) ? marks : fallback.previousMarksBand,
      hasDisabilityPwD:
        pwd === '1' ? true : pwd === '0' ? false : fallback.hasDisabilityPwD,
      parentOccupation:
        occ && VALID_OCC.includes(occ) ? occ : fallback.parentOccupation,
    },
  };
}
