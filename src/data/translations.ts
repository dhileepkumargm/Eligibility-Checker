import type {
  ApplicationStatus,
  Domicile,
  EducationLevel,
  Gender,
  IncomeBracket,
  Language,
  MarksBand,
  ParentOccupation,
  PortalType,
  SocialCategory,
  SortOrder,
} from '../types/scheme';

export interface Translations {
  brandName: string;
  brandSubtitle: string;
  navHowToApply: string;
  navPrintReport: string;
  langToggleEn: string;
  langToggleKn: string;

  heroEyebrow: string;
  heroTitle: string;
  heroDescription: string;

  checkerTitle: string;
  checkerSubtitle: string;
  quickDemosLabel: string;
  checkEligibilityBtn: string;
  resetBtn: string;
  shareLinkBtn: string;
  shareLinkCopied: string;

  fields: {
    educationLevel: string;
    category: string;
    incomeBracket: string;
    gender: string;
    residentialStatus: string;
    domicile: string;
    previousMarksBand: string;
    parentOccupation: string;
    hasDisabilityPwD: string;
  };

  refinementsHeading: string;
  educationOptions: Record<EducationLevel, string>;
  categoryOptions: Record<SocialCategory, string>;
  incomeOptions: Record<IncomeBracket, string>;
  genderOptions: Record<Gender, string>;
  residentialOptions: Record<'day_scholar' | 'hosteller', string>;
  domicileOptions: Record<Domicile, string>;
  marksOptions: Record<MarksBand, string>;
  occupationOptions: Record<ParentOccupation, string>;
  pwdToggleLabel: string;

  kpiMatchedSchemes: string;
  kpiMaxAnnualSupport: string;
  kpiReadyDocuments: string;
  kpiSavedShortlist: string;
  kpiClosingSoonSub: string;

  portalTabs: Record<'All' | PortalType, string>;
  searchPlaceholder: string;
  sortLabel: string;
  sortOptions: Record<SortOrder, string>;
  showAllSchemesLabel: string;
  savedOnlyLabel: string;
  showingMatchedOnly: string;
  showingAllCount: string;

  whyYouMatch: string;
  whyNotMatched: string;
  specialConditionPrefix: string;
  stackingNotePrefix: string;
  benefitLabel: string;
  deadlineLabel: string;
  closingInDays: string;
  closingToday: string;
  closedCheckExtension: string;
  rollingLabel: string;
  saveSchemeBtn: string;
  savedSchemeBtn: string;
  trackerStatusLabel: string;
  applicationStatuses: Record<ApplicationStatus, string>;
  documentChecklistBtn: string;
  applyOfficialBtn: string;

  emptyTitle: string;
  emptyDescription: string;
  emptyActionShowAll: string;

  drawerTitle: string;
  drawerSubtitle: string;
  drawerProgressLabel: string;
  drawerSharedNote: string;
  drawerClose: string;
  drawerApplyNow: string;

  guideSectionTitle: string;
  guideSectionSubtitle: string;
  guideSteps: Array<{
    stepNumber: string;
    title: string;
    description: string;
  }>;
  warningsTitle: string;
  warnings: Array<{
    title: string;
    description: string;
  }>;
  verificationLinksTitle: string;
  verificationLinks: Array<{
    title: string;
    subtitle: string;
    url: string;
  }>;

  printTitle: string;
  printGeneratedOn: string;
  printProfileSection: string;
  printMatchedSection: string;
  printMissingDocsLabel: string;
  printAllDocsReady: string;
  printNoMatches: string;
  printDisclaimer: string;

  footerText: string;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    brandName: 'SchemeMatch',
    brandSubtitle: 'Karnataka & India Public Scholarship Desk',
    navHowToApply: 'How to Apply',
    navPrintReport: 'Print Report',
    langToggleEn: 'English',
    langToggleKn: 'ಕನ್ನಡ',

    heroEyebrow: 'Academic Year 2026–27 · Karnataka SSP, NSP & Seva Sindhu',
    heroTitle: 'Find every Karnataka & Central scholarship you qualify for.',
    heroDescription:
      'Enter your student and family details to match across 20 Karnataka SSP, Seva Sindhu, and National Scholarship Portal (NSP) schemes—with rule-by-rule eligibility checks, stacking rules, deadlines, and a browser-saved document checklist.',

    checkerTitle: 'Student & Family Eligibility Profile',
    checkerSubtitle: 'Matches update automatically as you adjust your profile details.',
    quickDemosLabel: 'Sample Student Profiles:',
    checkEligibilityBtn: 'Check Eligibility',
    resetBtn: 'Reset',
    shareLinkBtn: 'Copy Share Link',
    shareLinkCopied: 'Link Copied',

    fields: {
      educationLevel: 'Education Level',
      category: 'Category',
      incomeBracket: 'Annual Family Income',
      gender: 'Gender',
      residentialStatus: 'Residential Status',
      domicile: 'Domicile State',
      previousMarksBand: 'Previous Exam Score',
      parentOccupation: 'Parent Occupation',
      hasDisabilityPwD: 'Disability Status',
    },

    refinementsHeading: 'Optional Precision Filters (Merit, PwD & Parent Occupation)',

    educationOptions: {
      pre_matric: 'Pre-Matric (Class 1–10)',
      puc: 'PUC (Class 11–12)',
      diploma: 'Diploma / ITI',
      ug: 'UG / B.E. / Degree',
      pg: 'Postgraduate',
    },

    categoryOptions: {
      sc: 'SC (Scheduled Caste)',
      st: 'ST (Scheduled Tribe)',
      obc: 'OBC (Cat-1, 2A, 2B, 3A, 3B)',
      minority: 'Minority',
      general: 'General / EWS',
    },

    incomeOptions: {
      below_1: 'Below ₹1 Lakh',
      '1_to_2.5': '₹1L – ₹2.5L',
      '2.5_to_5': '₹2.5L – ₹5L',
      '5_to_8': '₹5L – ₹8L',
      above_8: 'Above ₹8L',
    },

    genderOptions: {
      male: 'Male',
      female: 'Female',
      other: 'Other',
    },

    residentialOptions: {
      day_scholar: 'Day Scholar',
      hosteller: 'Hosteller',
    },

    domicileOptions: {
      karnataka: 'Karnataka',
      other: 'Other State',
    },

    marksOptions: {
      any: 'Not Specified (Show Merit Schemes)',
      below_60: 'Below 60%',
      '60_to_79': '60% – 79%',
      '80_plus': '80% & Above (Top Percentile)',
    },

    occupationOptions: {
      general: 'General / Salaried / Agriculture / Other',
      construction_worker: 'Registered Construction Worker (KBOCWWB)',
      labour_welfare: 'Organized Factory / Shop Worker (KLWB)',
    },

    pwdToggleLabel: 'Person with Disability (PwD ≥ 40% UDID)',

    kpiMatchedSchemes: 'Matched Schemes',
    kpiMaxAnnualSupport: 'Max Single-Scheme Support',
    kpiReadyDocuments: 'Saved Documents Ready',
    kpiSavedShortlist: 'Shortlisted & Tracked',
    kpiClosingSoonSub: 'closing within 30 days',

    portalTabs: {
      All: 'All Portals',
      'Karnataka SSP': 'Karnataka SSP',
      'National Portal (NSP)': 'Central NSP',
      'Seva Sindhu / Welfare': 'Seva Sindhu / Welfare',
    },

    searchPlaceholder: 'Search schemes or departments...',
    sortLabel: 'Sort',
    sortOptions: {
      benefit: 'Highest Benefit',
      deadline: 'Closing Soonest',
      saved: 'Saved First',
    },
    showAllSchemesLabel: 'Show All 20',
    savedOnlyLabel: 'Saved Only',
    showingMatchedOnly: 'Showing matched schemes for your profile',
    showingAllCount: 'Showing all 20 schemes (matched & unmatched)',

    whyYouMatch: 'Why You Match',
    whyNotMatched: 'Not Matched Because',
    specialConditionPrefix: 'Additional Condition',
    stackingNotePrefix: 'Stacking Rule',
    benefitLabel: 'Estimated Benefit',
    deadlineLabel: 'Deadline',
    closingInDays: 'Closing in {days}d',
    closingToday: 'Closing today',
    closedCheckExtension: 'Closed {date} · Check portal for extension',
    rollingLabel: 'Rolling',
    saveSchemeBtn: 'Save',
    savedSchemeBtn: 'Saved',
    trackerStatusLabel: 'Application Status',
    applicationStatuses: {
      saved: 'Saved / Planning',
      otr_done: 'NSP OTR Ready',
      applied: 'Applied on Portal',
      attested: 'College e-Attested',
      disbursed: 'DBT Disbursed',
    },
    documentChecklistBtn: 'Document Checklist',
    applyOfficialBtn: 'Apply on Official Portal',

    emptyTitle: 'No schemes matched your current filters',
    emptyDescription:
      'Try adjusting your filters, clearing "Saved Only", or enable "Show All 20" to inspect all scheme rules.',
    emptyActionShowAll: 'Show All 20 Schemes',

    drawerTitle: 'Document Readiness Checklist',
    drawerSubtitle: 'Check off documents you already have ready.',
    drawerProgressLabel: 'Documents Ready',
    drawerSharedNote:
      'Saved automatically in your browser. Checking a shared document (like Aadhaar) updates every scheme.',
    drawerClose: 'Close Checklist',
    drawerApplyNow: 'Proceed to Official Portal',

    guideSectionTitle: '2026–27 Application Guide',
    guideSectionSubtitle:
      'Follow this 4-step sequence to avoid portal rejections and Direct Benefit Transfer (DBT) delays.',
    guideSteps: [
      {
        stepNumber: '01',
        title: 'Generate NSP OTR (One-Time Registration)',
        description:
          'Create your 14-digit OTR on scholarships.gov.in using Aadhaar face authentication. Required for Central NSP schemes and Karnataka OBC/Post-Matric verification.',
      },
      {
        stepNumber: '02',
        title: 'Register on Karnataka SSP / Seva Sindhu',
        description:
          'Log in with your SSP Student ID or Aadhaar. Fetch your 15-digit RD Caste & Income Certificate and Kutumba Family ID automatically via e-KYC.',
      },
      {
        stepNumber: '03',
        title: 'Complete College e-Attestation',
        description:
          'Submit your SSP acknowledgement and bonafide / fee receipt to your institution nodal officer so your college verifies enrollment on the e-Attestation portal.',
      },
      {
        stepNumber: '04',
        title: 'Verify Aadhaar-Bank NPCI Seeding for DBT',
        description:
          'Confirm your bank account is seeded with Aadhaar on the NPCI mapper (check via MyAadhaar or bank branch) so scholarship funds credit without DBT failure.',
      },
    ],
    warningsTitle: '3 Common Rejection Mistakes to Avoid',
    warnings: [
      {
        title: 'Expired 15-Digit RD Certificate',
        description:
          'Income certificates issued by NadaKacheri are valid for 5 years (or 1 year for specific categories). Verify the RD number status before applying.',
      },
      {
        title: 'Bank Account Not NPCI-Seeded',
        description:
          'Simply linking Aadhaar for KYC is not enough. DBT fails if NPCI Aadhaar Mapper seeding is inactive or mapped to a dormant/closed account.',
      },
      {
        title: 'Name Mismatch Across Aadhaar & Marks Card',
        description:
          'Initials, spacing, or spelling differences between SSLC/PUC marks cards, Aadhaar, and bank passbook trigger automatic e-KYC verification holds.',
      },
    ],
    verificationLinksTitle: 'Direct Verification & Official Portals',
    verificationLinks: [
      {
        title: 'Karnataka SSP Portal',
        subtitle: 'Post-Matric login & e-Attestation',
        url: 'https://ssp.postmatric.karnataka.gov.in/',
      },
      {
        title: 'National Scholarship Portal',
        subtitle: '14-digit OTR & Central schemes',
        url: 'https://scholarships.gov.in/',
      },
      {
        title: 'NadaKacheri RD Status',
        subtitle: 'Verify Caste & Income RD validity',
        url: 'https://nadakacheri.karnataka.gov.in/',
      },
      {
        title: 'MyAadhaar NPCI Mapper',
        subtitle: 'Check Aadhaar-Bank DBT seeding',
        url: 'https://myaadhaar.uidai.gov.in/',
      },
    ],

    printTitle: 'SchemeMatch — 2026–27 Eligibility & Document Summary',
    printGeneratedOn: 'Generated on',
    printProfileSection: 'Applicant Profile Summary',
    printMatchedSection: 'Matched Schemes & Action Links',
    printMissingDocsLabel: 'Pending Documents',
    printAllDocsReady: 'All required documents checked ready',
    printNoMatches: 'No schemes matched the selected profile.',
    printDisclaimer:
      'Public Awareness Tool — Verify final eligibility criteria, income ceilings, and submission deadlines on official SSP, NSP, and Seva Sindhu portals.',

    footerText:
      'Built for Educational Social Responsibility • UN SDG 4 (Quality Education) • Public Awareness Tool — Verify final deadlines on official SSP/NSP portals.',
  },
  kn: {
    brandName: 'ಸ್ಕೀಮ್ ಮ್ಯಾಚ್',
    brandSubtitle: 'ಕರ್ನಾಟಕ ಮತ್ತು ಭಾರತ ವಿದ್ಯಾರ್ಥಿವೇತನ ಮಾಹಿತಿ ಕೇಂದ್ರ',
    navHowToApply: 'ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ವಿಧಾನ',
    navPrintReport: 'ವರದಿ ಮುದ್ರಿಸಿ',
    langToggleEn: 'English',
    langToggleKn: 'ಕನ್ನಡ',

    heroEyebrow: 'ಶೈಕ್ಷಣಿಕ ವರ್ಷ 2026–27 · ಕರ್ನಾಟಕ SSP, NSP ಮತ್ತು ಸೇವಾ ಸಿಂಧು',
    heroTitle: 'ನೀವು ಅರ್ಹರಾಗಿರುವ ಎಲ್ಲಾ ಕರ್ನಾಟಕ ಮತ್ತು ಕೇಂದ್ರ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳನ್ನು ಹುಡುಕಿ.',
    heroDescription:
      'ಕರ್ನಾಟಕ SSP, ಸೇವಾ ಸಿಂಧು ಮತ್ತು ರಾಷ್ಟ್ರೀಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್ (NSP) ಯೋಜನೆಗಳಲ್ಲಿ ನಿಮ್ಮ ಅರ್ಹತೆಯನ್ನು ಪರಿಶೀಲಿಸಿ — ಸ್ಪಷ್ಟ ಅರ್ಹತಾ ನಿಯಮಗಳು, ಕೊನೆಯ ದಿನಾಂಕಗಳು ಮತ್ತು ದಾಖಲೆಗಳ ಪಟ್ಟಿಯೊಂದಿಗೆ.',

    checkerTitle: 'ವಿದ್ಯಾರ್ಥಿ ಮತ್ತು ಕುಟುಂಬ ಅರ್ಹತಾ ವಿವರಗಳು',
    checkerSubtitle: 'ನೀವು ವಿವರಗಳನ್ನು ಬದಲಾಯಿಸಿದಂತೆ ಅರ್ಹ ಯೋಜನೆಗಳು ತಕ್ಷಣ ನವೀಕರಣಗೊಳ್ಳುತ್ತವೆ.',
    quickDemosLabel: 'ಮಾದರಿ ವಿದ್ಯಾರ್ಥಿ ಪ್ರೊಫೈಲ್‌ಗಳು:',
    checkEligibilityBtn: 'ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಿ',
    resetBtn: 'ಮರುಹೊಂದಿಸಿ',
    shareLinkBtn: 'ಹಂಚಿಕೆ ಲಿಂಕ್ ನಕಲಿಸಿ',
    shareLinkCopied: 'ಲಿಂಕ್ ನಕಲಿಸಲಾಗಿದೆ',

    fields: {
      educationLevel: 'ಶಿಕ್ಷಣ ಮಟ್ಟ',
      category: 'ವರ್ಗ (ಪ್ರವರ್ಗ)',
      incomeBracket: 'ವಾರ್ಷಿಕ ಕುಟುಂಬ ಆದಾಯ',
      gender: 'ಲಿಂಗ',
      residentialStatus: 'ವಸತಿ ಸ್ಥಿತಿ',
      domicile: 'ನಿವಾಸಿ ರಾಜ್ಯ',
      previousMarksBand: 'ಹಿಂದಿನ ಪರೀಕ್ಷಾ ಅಂಕಗಳು',
      parentOccupation: 'ಪೋಷಕರ ಉದ್ಯೋಗ',
      hasDisabilityPwD: 'ವಿಶೇಷಚೇತನ ಸ್ಥಿತಿ',
    },

    refinementsHeading: 'ಹೆಚ್ಚುವರಿ ನಿಖರ ಫಿಲ್ಟರ್‌ಗಳು (ಅಂಕಗಳು, PwD ಮತ್ತು ಪೋಷಕರ ಉದ್ಯೋಗ)',

    educationOptions: {
      pre_matric: 'ಮೆಟ್ರಿಕ್ ಪೂರ್ವ (ತರಗತಿ 1–10)',
      puc: 'ಪಿಯುಸಿ (ತರಗತಿ 11–12)',
      diploma: 'ಡಿಪ್ಲೊಮಾ / ಐಟಿಐ',
      ug: 'ಪದವಿ / ಬಿ.ಇ. (UG)',
      pg: 'ಸ್ನಾತಕೋತ್ತರ ಪದವಿ (PG)',
    },

    categoryOptions: {
      sc: 'ಪರಿಶಿಷ್ಟ ಜಾತಿ (SC)',
      st: 'ಪರಿಶಿಷ್ಟ ಪಂಗಡ (ST)',
      obc: 'ಹಿಂದುಳಿದ ವರ್ಗ (OBC)',
      minority: 'ಅಲ್ಪಸಂಖ್ಯಾತರು',
      general: 'ಸಾಮಾನ್ಯ / EWS',
    },

    incomeOptions: {
      below_1: '₹1 ಲಕ್ಷಕ್ಕಿಂತ ಕಡಿಮೆ',
      '1_to_2.5': '₹1 ಲಕ್ಷ – ₹2.5 ಲಕ್ಷ',
      '2.5_to_5': '₹2.5 ಲಕ್ಷ – ₹5 ಲಕ್ಷ',
      '5_to_8': '₹5 ಲಕ್ಷ – ₹8 ಲಕ್ಷ',
      above_8: '₹8 ಲಕ್ಷಕ್ಕಿಂತ ಹೆಚ್ಚು',
    },

    genderOptions: {
      male: 'ಪುರುಷ',
      female: 'ಮಹಿಳೆ',
      other: 'ಇತರೆ',
    },

    residentialOptions: {
      day_scholar: 'ಡೇ ಸ್ಕಾಲರ್ (ಮನೆಯಿಂದ ಓದು)',
      hosteller: 'ಹಾಸ್ಟೆಲ್ ವಿದ್ಯಾರ್ಥಿ',
    },

    domicileOptions: {
      karnataka: 'ಕರ್ನಾಟಕ',
      other: 'ಇತರೆ ರಾಜ್ಯ',
    },

    marksOptions: {
      any: 'ನಿರ್ದಿಷ್ಟಪಡಿಸಿಲ್ಲ (ಮೆರಿಟ್ ಯೋಜನೆ ತೋರಿಸಿ)',
      below_60: '60% ಕ್ಕಿಂತ ಕಡಿಮೆ',
      '60_to_79': '60% – 79%',
      '80_plus': '80% ಮತ್ತು ಮೇಲ್ಪಟ್ಟು (ಟಾಪ್ ಶ್ರೇಣಿ)',
    },

    occupationOptions: {
      general: 'ಸಾಮಾನ್ಯ / ವೇತನ / ಕೃಷಿ / ಇತರೆ',
      construction_worker: 'ನೋಂದಾಯಿತ ಕಟ್ಟಡ ಕಾರ್ಮಿಕ (KBOCWWB)',
      labour_welfare: 'ಸಂಘಟಿತ ಕಾರ್ಖಾನೆ / ಅಂಗಡಿ ಕಾರ್ಮಿಕ (KLWB)',
    },

    pwdToggleLabel: 'ವಿಶೇಷಚೇತನ ವಿದ್ಯಾರ್ಥಿ (PwD ≥ 40% UDID)',

    kpiMatchedSchemes: 'ಅರ್ಹ ಯೋಜನೆಗಳು',
    kpiMaxAnnualSupport: 'ಗರಿಷ್ಠ ವಾರ್ಷಿಕ ನೆರವು',
    kpiReadyDocuments: 'ಸಿದ್ಧವಿರುವ ದಾಖಲೆಗಳು',
    kpiSavedShortlist: 'ಉಳಿಸಿದ ಯೋಜನೆಗಳು',
    kpiClosingSoonSub: '30 ದಿನಗಳಲ್ಲಿ ಕೊನೆ',

    portalTabs: {
      All: 'ಎಲ್ಲಾ ಪೋರ್ಟಲ್‌ಗಳು',
      'Karnataka SSP': 'ಕರ್ನಾಟಕ SSP',
      'National Portal (NSP)': 'ಕೇಂದ್ರ NSP',
      'Seva Sindhu / Welfare': 'ಸೇವಾ ಸಿಂಧು / ಕಲ್ಯಾಣ',
    },

    searchPlaceholder: 'ಯೋಜನೆ ಅಥವಾ ಇಲಾಖೆ ಹುಡುಕಿ...',
    sortLabel: 'ಕ್ರಮ',
    sortOptions: {
      benefit: 'ಗರಿಷ್ಠ ಸಹಾಯಧನ',
      deadline: 'ಶೀಘ್ರ ಕೊನೆಯ ದಿನಾಂಕ',
      saved: 'ಉಳಿಸಿದವು ಮೊದಲು',
    },
    showAllSchemesLabel: 'ಎಲ್ಲಾ 20 ತೋರಿಸಿ',
    savedOnlyLabel: 'ಉಳಿಸಿದವು ಮಾತ್ರ',
    showingMatchedOnly: 'ನಿಮ್ಮ ಪ್ರೊಫೈಲ್‌ಗೆ ಹೊಂದಿಕೆಯಾಗುವ ಯೋಜನೆಗಳು',
    showingAllCount: 'ಎಲ್ಲಾ 20 ಯೋಜನೆಗಳನ್ನು ತೋರಿಸಲಾಗುತ್ತಿದೆ (ಅರ್ಹ ಮತ್ತು ಅನರ್ಹ)',

    whyYouMatch: 'ನೀವು ಏಕೆ ಅರ್ಹರು',
    whyNotMatched: 'ಹೊಂದಿಕೆಯಾಗದ ಕಾರಣಗಳು',
    specialConditionPrefix: 'ಹೆಚ್ಚುವರಿ ಷರತ್ತು',
    stackingNotePrefix: 'ಸಂಯೋಜನೆ ನಿಯಮ',
    benefitLabel: 'ಅಂದಾಜು ಸಹಾಯಧನ',
    deadlineLabel: 'ಕೊನೆಯ ದಿನಾಂಕ',
    closingInDays: '{days} ದಿನಗಳಲ್ಲಿ ಕೊನೆ',
    closingToday: 'ಇಂದೇ ಕೊನೆಯ ದಿನಾಂಕ',
    closedCheckExtension: '{date} ಮುಕ್ತಾಯ · ವಿಸ್ತರಣೆಗೆ ಪೋರ್ಟಲ್ ನೋಡಿ',
    rollingLabel: 'ನಿರಂತರ',
    saveSchemeBtn: 'ಉಳಿಸಿ',
    savedSchemeBtn: 'ಉಳಿಸಲಾಗಿದೆ',
    trackerStatusLabel: 'ಅರ್ಜಿ ಸ್ಥಿತಿ',
    applicationStatuses: {
      saved: 'ಉಳಿಸಲಾಗಿದೆ / ಯೋಜನೆ',
      otr_done: 'NSP OTR ಸಿದ್ಧ',
      applied: 'ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಕೆ',
      attested: 'ಕಾಲೇಜು e-Attestation ಪೂರ್ಣ',
      disbursed: 'DBT ಹಣ ಜಮೆ',
    },
    documentChecklistBtn: 'ದಾಖಲೆಗಳ ಪಟ್ಟಿ',
    applyOfficialBtn: 'ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ',

    emptyTitle: 'ಪ್ರಸ್ತುತ ಆಯ್ಕೆಗಳಿಗೆ ಯಾವುದೇ ಯೋಜನೆ ಹೊಂದಿಕೆಯಾಗಿಲ್ಲ',
    emptyDescription:
      'ಫಿಲ್ಟರ್‌ಗಳನ್ನು ಬದಲಾಯಿಸಿ ನೋಡಿ, ಅಥವಾ ಎಲ್ಲಾ ನಿಯಮಗಳನ್ನು ನೋಡಲು "ಎಲ್ಲಾ 20 ತೋರಿಸಿ" ಆಯ್ಕೆಯನ್ನು ಆನ್ ಮಾಡಿ.',
    emptyActionShowAll: 'ಎಲ್ಲಾ 20 ಯೋಜನೆಗಳನ್ನು ತೋರಿಸಿ',

    drawerTitle: 'ದಾಖಲೆಗಳ ಸಿದ್ಧತಾ ಪಟ್ಟಿ',
    drawerSubtitle: 'ನಿಮ್ಮ ಬಳಿ ಸಿದ್ಧವಿರುವ ದಾಖಲೆಗಳನ್ನು ಗುರುತಿಸಿ.',
    drawerProgressLabel: 'ದಾಖಲೆಗಳು ಸಿದ್ಧ',
    drawerSharedNote:
      'ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಉಳಿಸಲಾಗುತ್ತದೆ. ಆಧಾರ್‌ನಂತಹ ಸಾಮಾನ್ಯ ದಾಖಲೆಯನ್ನು ಗುರುತಿಸಿದರೆ ಎಲ್ಲಾ ಯೋಜನೆಗಳಲ್ಲೂ ನವೀಕರಣಗೊಳ್ಳುತ್ತದೆ.',
    drawerClose: 'ಮುಚ್ಚಿ',
    drawerApplyNow: 'ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗೆ ತೆರಳಿ',

    guideSectionTitle: '2026–27 ಅರ್ಜಿ ಸಲ್ಲಿಕೆ ಮಾರ್ಗದರ್ಶಿ',
    guideSectionSubtitle:
      'ಅರ್ಜಿ ತಿರಸ್ಕೃತಗೊಳ್ಳುವುದನ್ನು ಮತ್ತು DBT ವಿಳಂಬವನ್ನು ತಪ್ಪಿಸಲು ಈ 4 ಹಂತಗಳನ್ನು ಅನುಸರಿಸಿ.',
    guideSteps: [
      {
        stepNumber: '01',
        title: 'NSP OTR (ಒನ್-ಟೈಮ್ ನೋಂದಣಿ) ಪಡೆಯಿರಿ',
        description:
          'scholarships.gov.in ನಲ್ಲಿ ಆಧಾರ್ ಫೇಸ್ ಆಥೆಂಟಿಕೇಶನ್ ಮೂಲಕ 14 ಅಂಕಿಯ OTR ರಚಿಸಿ. ಕೇಂದ್ರ NSP ಮತ್ತು ಕರ್ನಾಟಕ OBC ಪರಿಶೀಲನೆಗೆ ಇದು ಅಗತ್ಯ.',
      },
      {
        stepNumber: '02',
        title: 'ಕರ್ನಾಟಕ SSP / ಸೇವಾ ಸಿಂಧುನಲ್ಲಿ ನೋಂದಾಯಿಸಿ',
        description:
          'ನಿಮ್ಮ SSP ವಿದ್ಯಾರ್ಥಿ ಐಡಿ ಅಥವಾ ಆಧಾರ್ ಬಳಸಿ ಲಾಗಿನ್ ಆಗಿ. e-KYC ಮೂಲಕ 15 ಅಂಕಿಯ RD ಜಾತಿ/ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ಕುಟುಂಬ ಐಡಿ ಪಡೆಯಿರಿ.',
      },
      {
        stepNumber: '03',
        title: 'ಕಾಲೇಜು e-Attestation ಪೂರ್ಣಗೊಳಿಸಿ',
        description:
          'ನಿಮ್ಮ SSP ಅರ್ಜಿ ಪ್ರತಿಯನ್ನು ಮತ್ತು ಶುಲ್ಕ ರಸೀದಿಯನ್ನು ಕಾಲೇಜು ನೋಡಲ್ ಅಧಿಕಾರಿಗೆ ಸಲ್ಲಿಸಿ e-Attestation ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ದೃಢೀಕರಿಸಿಕೊಳ್ಳಿ.',
      },
      {
        stepNumber: '04',
        title: 'DBT ಗಾಗಿ ಆಧಾರ್-ಬ್ಯಾಂಕ್ NPCI ಸೀಡಿಂಗ್ ಪರಿಶೀಲಿಸಿ',
        description:
          'ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಯು NPCI ಮ್ಯಾಪರ್‌ನಲ್ಲಿ ಆಧಾರ್‌ನೊಂದಿಗೆ ಸೀಡ್ ಆಗಿದೆಯೇ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ, ಇದರಿಂದ ಹಣ ನೇರವಾಗಿ ಜಮೆಯಾಗುತ್ತದೆ.',
      },
    ],
    warningsTitle: 'ತಪ್ಪಿಸಬೇಕಾದ 3 ಸಾಮಾನ್ಯ ತಿರಸ್ಕರಣಾ ತಪ್ಪುಗಳು',
    warnings: [
      {
        title: 'ಅವಧಿ ಮುಗಿದ 15-ಅಂಕಿಯ RD ಪ್ರಮಾಣಪತ್ರ',
        description:
          'ನಾಡಕಚೇರಿ ಆದಾಯ ಪ್ರಮಾಣಪತ್ರವು ಸಾಮಾನ್ಯವಾಗಿ 5 ವರ್ಷ (ಕೆಲವು ವರ್ಗಗಳಿಗೆ 1 ವರ್ಷ) ಮಾನ್ಯತೆ ಹೊಂದಿರುತ್ತದೆ. ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಮೊದಲು RD ಸಂಖ್ಯೆಯ ಸ್ಥಿತಿ ಪರಿಶೀಲಿಸಿ.',
      },
      {
        title: 'NPCI-ಸೀಡ್ ಆಗದ ಬ್ಯಾಂಕ್ ಖಾತೆ',
        description:
          'ಬ್ಯಾಂಕ್‌ನಲ್ಲಿ ಕೇವಲ ಆಧಾರ್ KYC ನೀಡಿದರೆ ಸಾಲದು. NPCI ಆಧಾರ್ ಮ್ಯಾಪರ್ ಸಕ್ರಿಯವಾಗಿಲ್ಲದಿದ್ದರೆ ಅಥವಾ ಖಾತೆ ನಿಷ್ಕ್ರಿಯವಾಗಿದ್ದರೆ DBT ವಿಫಲವಾಗುತ್ತದೆ.',
      },
      {
        title: 'ಆಧಾರ್ ಮತ್ತು ಅಂಕಪಟ್ಟಿಯಲ್ಲಿ ಹೆಸರು ವ್ಯತ್ಯಾಸ',
        description:
          'SSLC/PUC ಅಂಕಪಟ್ಟಿ, ಆಧಾರ್ ಮತ್ತು ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್‌ನಲ್ಲಿನ ಹೆಸರು ಅಥವಾ ಇನಿಶಿಯಲ್ ವ್ಯತ್ಯಾಸದಿಂದ e-KYC ಪರಿಶೀಲನೆ ತಡೆಹಿಡಿಯಲ್ಪಡುತ್ತದೆ.',
      },
    ],
    verificationLinksTitle: 'ನೇರ ಪರಿಶೀಲನೆ ಮತ್ತು ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗಳು',
    verificationLinks: [
      {
        title: 'ಕರ್ನಾಟಕ SSP ಪೋರ್ಟಲ್',
        subtitle: 'ಲಾಗಿನ್ ಮತ್ತು ಕಾಲೇಜು e-Attestation',
        url: 'https://ssp.postmatric.karnataka.gov.in/',
      },
      {
        title: 'ರಾಷ್ಟ್ರೀಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್',
        subtitle: '14-ಅಂಕಿಯ OTR ಮತ್ತು ಕೇಂದ್ರ ಯೋಜನೆಗಳು',
        url: 'https://scholarships.gov.in/',
      },
      {
        title: 'ನಾಡಕಚೇರಿ RD ಸ್ಥಿತಿ ಪರಿಶೀಲನೆ',
        subtitle: 'ಜಾತಿ ಮತ್ತು ಆದಾಯ RD ಮಾನ್ಯತೆ ಪರಿಶೀಲಿಸಿ',
        url: 'https://nadakacheri.karnataka.gov.in/',
      },
      {
        title: 'MyAadhaar NPCI ಮ್ಯಾಪರ್',
        subtitle: 'ಆಧಾರ್-ಬ್ಯಾಂಕ್ DBT ಸೀಡಿಂಗ್ ಪರಿಶೀಲಿಸಿ',
        url: 'https://myaadhaar.uidai.gov.in/',
      },
    ],

    printTitle: 'ಸ್ಕೀಮ್ ಮ್ಯಾಚ್ — 2026–27 ಅರ್ಹತೆ ಮತ್ತು ದಾಖಲೆಗಳ ವರದಿ',
    printGeneratedOn: 'ರಚಿಸಿದ ದಿನಾಂಕ',
    printProfileSection: 'ಅರ್ಜಿದಾರರ ಪ್ರೊಫೈಲ್ ವಿವರ',
    printMatchedSection: 'ಅರ್ಹ ಯೋಜನೆಗಳು ಮತ್ತು ಅರ್ಜಿ ಲಿಂಕ್‌ಗಳು',
    printMissingDocsLabel: 'ಬಾಕಿ ಇರುವ ದಾಖಲೆಗಳು',
    printAllDocsReady: 'ಎಲ್ಲಾ ಅಗತ್ಯ ದಾಖಲೆಗಳು ಸಿದ್ಧವಾಗಿವೆ',
    printNoMatches: 'ಆಯ್ಕೆಮಾಡಿದ ವಿವರಗಳಿಗೆ ಯಾವುದೇ ಯೋಜನೆ ಹೊಂದಿಕೆಯಾಗಿಲ್ಲ.',
    printDisclaimer:
      'ಸಾರ್ವಜನಿಕ ಜಾಗೃತಿ ಸಾಧನ — ಅಂತಿಮ ಅರ್ಹತಾ ನಿಯಮಗಳು, ಆದಾಯ ಮಿತಿ ಮತ್ತು ಕೊನೆಯ ದಿನಾಂಕಗಳನ್ನು ಅಧಿಕೃತ SSP, NSP ಮತ್ತು ಸೇವಾ ಸಿಂಧು ಪೋರ್ಟಲ್‌ಗಳಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.',

    footerText:
      'ಶೈಕ್ಷಣಿಕ ಸಾಮಾಜಿಕ ಜವಾಬ್ದಾರಿಗಾಗಿ ನಿರ್ಮಿಸಲಾಗಿದೆ • UN SDG 4 (ಗುಣಮಟ್ಟದ ಶಿಕ್ಷಣ) • ಸಾರ್ವಜನಿಕ ಜಾಗೃತಿ ಸಾಧನ — ಅಧಿಕೃತ SSP/NSP ಪೋರ್ಟಲ್‌ಗಳಲ್ಲಿ ಕೊನೆಯ ದಿನಾಂಕಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.',
  },
};
