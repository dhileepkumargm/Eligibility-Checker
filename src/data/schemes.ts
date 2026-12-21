import type { DemoPreset, RequiredDocument, Scheme } from '../types/scheme';

export const DOCS: Record<string, RequiredDocument> = {
  aadhaar: {
    id: 'aadhaar',
    label: { en: 'Aadhaar Card (e-KYC enabled)', kn: 'ಆಧಾರ್ ಕಾರ್ಡ್ (e-KYC ಸಕ್ರಿಯ)' },
  },
  rd_caste_income: {
    id: 'rd_caste_income',
    label: {
      en: '15-Digit RD Caste & Income Certificate',
      kn: '15-ಅಂಕಿಯ RD ಜಾತಿ ಮತ್ತು ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ',
    },
  },
  rd_income: {
    id: 'rd_income',
    label: {
      en: '15-Digit RD Income Certificate (NadaKacheri)',
      kn: '15-ಅಂಕಿಯ RD ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ (ನಾಡಕಚೇರಿ)',
    },
  },
  kutumba_id: {
    id: 'kutumba_id',
    label: { en: 'Karnataka Kutumba Family ID', kn: 'ಕರ್ನಾಟಕ ಕುಟುಂಬ ಐಡಿ (Kutumba ID)' },
  },
  nsp_otr: {
    id: 'nsp_otr',
    label: {
      en: 'NSP OTR (14-Digit One-Time Registration)',
      kn: 'NSP OTR (14-ಅಂಕಿಯ ಒನ್-ಟೈಮ್ ನೋಂದಣಿ)',
    },
  },
  prev_marks: {
    id: 'prev_marks',
    label: {
      en: 'Previous Year Marks Card (SSLC / PUC / Sem)',
      kn: 'ಹಿಂದಿನ ವರ್ಷದ ಅಂಕಪಟ್ಟಿ (SSLC / PUC / ಸೆಮಿಸ್ಟರ್)',
    },
  },
  college_bonafide: {
    id: 'college_bonafide',
    label: {
      en: 'College e-Attestation / Bonafide & Fee Receipt',
      kn: 'ಕಾಲೇಜು e-Attestation / ಬೋನಫೈಡ್ ಮತ್ತು ಶುಲ್ಕ ರಸೀದಿ',
    },
  },
  bank_npci: {
    id: 'bank_npci',
    label: {
      en: 'Aadhaar-Seeded (NPCI) Bank Passbook',
      kn: 'ಆಧಾರ್-ಸೀಡ್ (NPCI) ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್',
    },
  },
  udid_disability: {
    id: 'udid_disability',
    label: {
      en: 'UDID / Disability Certificate (≥ 40%)',
      kn: 'UDID / ಅಂಗವಿಕಲತೆ ಪ್ರಮಾಣಪತ್ರ (≥ 40%)',
    },
  },
  labour_card: {
    id: 'labour_card',
    label: {
      en: 'Registered KBOCWWB / Labour Welfare Card',
      kn: 'ನೋಂದಾಯಿತ ಕಟ್ಟಡ ಕಾರ್ಮಿಕ / ಕಾರ್ಮಿಕ ಕಲ್ಯಾಣ ಕಾರ್ಡ್',
    },
  },
  ration_card: {
    id: 'ration_card',
    label: {
      en: 'BPL / Antyodaya / APL Ration Card',
      kn: 'BPL / ಅಂತ್ಯೋದಯ / APL ಪಡಿತರ ಚೀಟಿ',
    },
  },
  rent_hostel_proof: {
    id: 'rent_hostel_proof',
    label: {
      en: 'Private Room Rent Agreement / Hostel Rejection Proof',
      kn: 'ಖಾಸಗಿ ಕೊಠಡಿ ಬಾಡಿಗೆ ಒಪ್ಪಂದ / ಹಾಸ್ಟೆಲ್ ಸಿಗದಿರುವ ದೃಢೀಕರಣ',
    },
  },
  degree_diploma_cert: {
    id: 'degree_diploma_cert',
    label: {
      en: 'Provisional Degree / Diploma Marks Card (2025–26)',
      kn: 'ತಾತ್ಕಾಲಿಕ ಪದವಿ / ಡಿಪ್ಲೊಮಾ ಅಂಕಪಟ್ಟಿ (2025–26)',
    },
  },
  minority_declaration: {
    id: 'minority_declaration',
    label: {
      en: 'Minority Community Self-Declaration / RD Certificate',
      kn: 'ಅಲ್ಪಸಂಖ್ಯಾತ ಸಮುದಾಯ ಸ್ವಯಂ ಘೋಷಣೆ / RD ಪ್ರಮಾಣಪತ್ರ',
    },
  },
};

export const DEMO_PRESETS: DemoPreset[] = [
  {
    id: 'be-obc-ka',
    label: {
      en: 'B.E. Student (OBC, ₹2L, Karnataka)',
      kn: 'ಬಿ.ಇ. ವಿದ್ಯಾರ್ಥಿ (OBC, ₹2 ಲಕ್ಷ, ಕರ್ನಾಟಕ)',
    },
    profile: {
      educationLevel: 'ug',
      category: 'obc',
      incomeBracket: '1_to_2.5',
      gender: 'male',
      residentialStatus: 'day_scholar',
      domicile: 'karnataka',
      previousMarksBand: '80_plus',
      hasDisabilityPwD: false,
      parentOccupation: 'general',
    },
  },
  {
    id: 'girl-eng-gen',
    label: {
      en: 'Girl Engineering Student (General, ₹4L)',
      kn: 'ವಿದ್ಯಾರ್ಥಿನಿ ಎಂಜಿನಿಯರಿಂಗ್ (ಸಾಮಾನ್ಯ, ₹4 ಲಕ್ಷ)',
    },
    profile: {
      educationLevel: 'ug',
      category: 'general',
      incomeBracket: '2.5_to_5',
      gender: 'female',
      residentialStatus: 'day_scholar',
      domicile: 'karnataka',
      previousMarksBand: '80_plus',
      hasDisabilityPwD: false,
      parentOccupation: 'general',
    },
  },
  {
    id: 'diploma-sc-hostel',
    label: {
      en: 'Diploma Hosteller (SC, ₹1.5L)',
      kn: 'ಡಿಪ್ಲೊಮಾ ಹಾಸ್ಟೆಲ್ ವಿದ್ಯಾರ್ಥಿ (SC, ₹1.5 ಲಕ್ಷ)',
    },
    profile: {
      educationLevel: 'diploma',
      category: 'sc',
      incomeBracket: '1_to_2.5',
      gender: 'male',
      residentialStatus: 'hosteller',
      domicile: 'karnataka',
      previousMarksBand: '60_to_79',
      hasDisabilityPwD: false,
      parentOccupation: 'general',
    },
  },
];

export const SCHEMES: Scheme[] = [
  {
    id: 'ssp-sc-postmatric',
    title: {
      en: 'Karnataka SSP SC Post-Matric Scholarship',
      kn: 'ಕರ್ನಾಟಕ SSP ಪರಿಶಿಷ್ಟ ಜಾತಿ (SC) ಮೆಟ್ರಿಕ್ ನಂತರದ ವಿದ್ಯಾರ್ಥಿವೇತನ',
    },
    shortDescription: {
      en: 'Maintenance allowance and full tuition fee reimbursement for Scheduled Caste students studying PUC, Diploma, UG, and PG courses in Karnataka.',
      kn: 'ಕರ್ನಾಟಕದಲ್ಲಿ ಪಿಯುಸಿ, ಡಿಪ್ಲೊಮಾ, ಪದವಿ ಮತ್ತು ಸ್ನಾತಕೋತ್ತರ ವ್ಯಾಸಂಗ ಮಾಡುತ್ತಿರುವ ಪರಿಶಿಷ್ಟ ಜಾತಿ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ನಿರ್ವಹಣಾ ಭತ್ಯೆ ಮತ್ತು ಶುಲ್ಕ ಮರುಪಾವತಿ.',
    },
    department: {
      en: 'Social Welfare Department, Govt of Karnataka',
      kn: 'ಸಮಾಜ ಕಲ್ಯಾಣ ಇಲಾಖೆ, ಕರ್ನಾಟಕ ಸರ್ಕಾರ',
    },
    portalType: 'Karnataka SSP',
    benefitAmount: {
      en: '₹7,000/yr (Day Scholar) + Fee Reimbursement',
      kn: '₹7,000/ವರ್ಷ (ಡೇ ಸ್ಕಾಲರ್) + ಶುಲ್ಕ ಮರುಪಾವತಿ',
    },
    hostellerBenefitAmount: {
      en: '₹13,500/yr (Hosteller) + Fee Reimbursement',
      kn: '₹13,500/ವರ್ಷ (ಹಾಸ್ಟೆಲ್) + ಶುಲ್ಕ ಮರುಪಾವತಿ',
    },
    annualEstimateInr: 7000,
    hostellerAnnualEstimateInr: 13500,
    deadline: { en: 'Jan 31, 2027', kn: 'ಜನವರಿ 31, 2027' },
    deadlineIso: '2027-01-31',
    officialUrl: 'https://ssp.postmatric.karnataka.gov.in/',
    rules: {
      educationLevels: ['puc', 'diploma', 'ug', 'pg'],
      categories: ['sc'],
      maxIncomeLakhs: 2.5,
      genders: ['male', 'female', 'other'],
      residentialStatus: ['day_scholar', 'hosteller'],
      domicileRequired: 'karnataka',
    },
    stackingNote: {
      en: 'Stackable with Vidyasiri (if not in govt hostel). Do not duplicate with Central SC Post-Matric.',
      kn: 'ವಿದ್ಯಾಸಿರಿ ಜೊತೆಗೆ ಸಂಯೋಜಿಸಬಹುದು (ಸರ್ಕಾರಿ ಹಾಸ್ಟೆಲ್ ಇಲ್ಲದಿದ್ದರೆ). ಕೇಂದ್ರ SC ಯೋಜನೆ ಜೊತೆ ದ್ವಿಗುಣ ಅರ್ಜಿ ಸಲ್ಲಿಸಬೇಡಿ.',
    },
    requiredDocuments: [
      DOCS.aadhaar,
      DOCS.rd_caste_income,
      DOCS.kutumba_id,
      DOCS.prev_marks,
      DOCS.college_bonafide,
      DOCS.bank_npci,
    ],
  },
  {
    id: 'ssp-st-postmatric',
    title: {
      en: 'Karnataka SSP ST Post-Matric Scholarship',
      kn: 'ಕರ್ನಾಟಕ SSP ಪರಿಶಿಷ್ಟ ಪಂಗಡ (ST) ಮೆಟ್ರಿಕ್ ನಂತರದ ವಿದ್ಯಾರ್ಥಿವೇತನ',
    },
    shortDescription: {
      en: 'Post-matric maintenance stipend and mandatory fee reimbursement for Scheduled Tribe students enrolled in recognized Karnataka institutions.',
      kn: 'ಕರ್ನಾಟಕದ ಮಾನ್ಯತೆ ಪಡೆದ ಸಂಸ್ಥೆಗಳಲ್ಲಿ ಓದುತ್ತಿರುವ ಪರಿಶಿಷ್ಟ ಪಂಗಡದ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ನಿರ್ವಹಣಾ ಭತ್ಯೆ ಮತ್ತು ಬೋಧನಾ ಶುಲ್ಕ ಮರುಪಾವತಿ.',
    },
    department: {
      en: 'Tribal Welfare Department, Govt of Karnataka',
      kn: 'ಪರಿಶಿಷ್ಟ ಪಂಗಡಗಳ ಕಲ್ಯಾಣ ಇಲಾಖೆ, ಕರ್ನಾಟಕ ಸರ್ಕಾರ',
    },
    portalType: 'Karnataka SSP',
    benefitAmount: {
      en: '₹7,000/yr (Day Scholar) + Fee Reimbursement',
      kn: '₹7,000/ವರ್ಷ (ಡೇ ಸ್ಕಾಲರ್) + ಶುಲ್ಕ ಮರುಪಾವತಿ',
    },
    hostellerBenefitAmount: {
      en: '₹13,500/yr (Hosteller) + Fee Reimbursement',
      kn: '₹13,500/ವರ್ಷ (ಹಾಸ್ಟೆಲ್) + ಶುಲ್ಕ ಮರುಪಾವತಿ',
    },
    annualEstimateInr: 7000,
    hostellerAnnualEstimateInr: 13500,
    deadline: { en: 'Dec 31, 2026', kn: 'ಡಿಸೆಂಬರ್ 31, 2026' },
    deadlineIso: '2026-12-31',
    officialUrl: 'https://ssp.postmatric.karnataka.gov.in/',
    rules: {
      educationLevels: ['puc', 'diploma', 'ug', 'pg'],
      categories: ['st'],
      maxIncomeLakhs: 2.5,
      genders: ['male', 'female', 'other'],
      residentialStatus: ['day_scholar', 'hosteller'],
      domicileRequired: 'karnataka',
    },
    stackingNote: {
      en: 'Stackable with Vidyasiri (if outside govt hostel). Cannot be duplicated with another Post-Matric stipend.',
      kn: 'ವಿದ್ಯಾಸಿರಿ ಜೊತೆ ಸಂಯೋಜಿಸಬಹುದು. ಇತರೆ ಮೆಟ್ರಿಕ್ ನಂತರದ ಭತ್ಯೆ ಜೊತೆ ದ್ವಿಗುಣ ಪಡೆಯುವಂತಿಲ್ಲ.',
    },
    requiredDocuments: [
      DOCS.aadhaar,
      DOCS.rd_caste_income,
      DOCS.kutumba_id,
      DOCS.prev_marks,
      DOCS.college_bonafide,
      DOCS.bank_npci,
    ],
  },
  {
    id: 'ssp-obc-postmatric',
    title: {
      en: 'Karnataka SSP Backward Classes (OBC) Post-Matric Scholarship',
      kn: 'ಕರ್ನಾಟಕ SSP ಹಿಂದುಳಿದ ವರ್ಗಗಳ (OBC) ಮೆಟ್ರಿಕ್ ನಂತರದ ವಿದ್ಯಾರ್ಥಿವೇತನ',
    },
    shortDescription: {
      en: 'Fee concession and maintenance allowance up to ₹20,000 for Cat-1, 2A, 3A, and 3B students. Requires active NSP OTR number during SSP linking.',
      kn: 'ಪ್ರವರ್ಗ-1, 2A, 3A ಮತ್ತು 3B ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ₹20,000 ವರೆಗೆ ಶುಲ್ಕ ಮರುಪಾವತಿ ಮತ್ತು ಭತ್ಯೆ. ಅರ್ಜಿ ಸಲ್ಲಿಕೆಗೆ NSP OTR ಸಂಖ್ಯೆ ಕಡ್ಡಾಯ.',
    },
    department: {
      en: 'Backward Classes Welfare Dept, Karnataka',
      kn: 'ಹಿಂದುಳಿದ ವರ್ಗಗಳ ಕಲ್ಯಾಣ ಇಲಾಖೆ, ಕರ್ನಾಟಕ',
    },
    portalType: 'Karnataka SSP',
    benefitAmount: {
      en: 'Up to ₹20,000/yr (Fee Reimbursement + Allowance)',
      kn: 'ವರ್ಷಕ್ಕೆ ₹20,000 ವರೆಗೆ (ಶುಲ್ಕ ಮರುಪಾವತಿ + ಭತ್ಯೆ)',
    },
    annualEstimateInr: 20000,
    deadline: { en: 'Nov 30, 2026', kn: 'ನವೆಂಬರ್ 30, 2026' },
    deadlineIso: '2026-11-30',
    officialUrl: 'https://ssp.postmatric.karnataka.gov.in/',
    rules: {
      educationLevels: ['puc', 'diploma', 'ug', 'pg'],
      categories: ['obc'],
      maxIncomeLakhs: 2.5,
      genders: ['male', 'female', 'other'],
      residentialStatus: ['day_scholar', 'hosteller'],
      domicileRequired: 'karnataka',
    },
    additionalCondition: {
      en: 'Cat-1 cap ₹2.5L; Cat-2A/3A/3B cap ₹1L. Phase-1 closed Nov 30 — verify SSP for extensions',
      kn: 'ಪ್ರವರ್ಗ-1 ಮಿತಿ ₹2.5 ಲಕ್ಷ; 2A/3A/3B ಮಿತಿ ₹1 ಲಕ್ಷ. ನ.30 ಮುಕ್ತಾಯ — ವಿಸ್ತರಣೆಗೆ SSP ನೋಡಿ',
    },
    stackingNote: {
      en: 'Choose either SSP OBC Post-Matric OR NSP PM-YASASVI (not both). Stackable with Vidyasiri.',
      kn: 'SSP OBC ಅಥವಾ NSP PM-YASASVI ಒಂದನ್ನು ಮಾತ್ರ ಆಯ್ಕೆಮಾಡಿ (ಎರಡನ್ನೂ ಅಲ್ಲ). ವಿದ್ಯಾಸಿರಿ ಜೊತೆ ಸಂಯೋಜಿಸಬಹುದು.',
    },
    requiredDocuments: [
      DOCS.aadhaar,
      DOCS.nsp_otr,
      DOCS.rd_caste_income,
      DOCS.kutumba_id,
      DOCS.prev_marks,
      DOCS.college_bonafide,
      DOCS.bank_npci,
    ],
  },
  {
    id: 'ssp-vidyasiri',
    title: {
      en: 'Vidyasiri Food & Accommodation Scheme (Karnataka)',
      kn: 'ವಿದ್ಯಾಸಿರಿ ಆಹಾರ ಮತ್ತು ವಸತಿ ಸಹಾಯ ಯೋಜನೆ (ಕರ್ನಾಟಕ)',
    },
    shortDescription: {
      en: 'Monthly ₹1,500 allowance for 10 academic months (₹15,000/yr) for post-matric students who could not secure admission in a government hostel.',
      kn: 'ಸರ್ಕಾರಿ ಹಾಸ್ಟೆಲ್‌ನಲ್ಲಿ ಪ್ರವೇಶ ಸಿಗದ ಮೆಟ್ರಿಕ್ ನಂತರದ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ 10 ತಿಂಗಳವರೆಗೆ ತಿಂಗಳಿಗೆ ₹1,500 (ವರ್ಷಕ್ಕೆ ₹15,000) ವಸತಿ ಮತ್ತು ಊಟದ ನೆರವು.',
    },
    department: {
      en: 'Backward Classes & Social Welfare Dept, Karnataka',
      kn: 'ಹಿಂದುಳಿದ ವರ್ಗಗಳ ಮತ್ತು ಸಮಾಜ ಕಲ್ಯಾಣ ಇಲಾಖೆ, ಕರ್ನಾಟಕ',
    },
    portalType: 'Karnataka SSP',
    benefitAmount: {
      en: '₹15,000/yr (₹1,500 × 10 months)',
      kn: '₹15,000/ವರ್ಷ (ತಿಂಗಳಿಗೆ ₹1,500 × 10 ತಿಂಗಳು)',
    },
    annualEstimateInr: 15000,
    deadline: { en: 'Nov 30 (BCWD) · Jan 31 (SC)', kn: 'ನ.30 (OBC) · ಜ.31 (SC)' },
    deadlineIso: '2027-01-31',
    officialUrl: 'https://ssp.postmatric.karnataka.gov.in/',
    rules: {
      educationLevels: ['puc', 'diploma', 'ug', 'pg'],
      categories: ['sc', 'st', 'obc', 'minority'],
      maxIncomeLakhs: 2.5,
      genders: ['male', 'female', 'other'],
      residentialStatus: ['day_scholar'],
      domicileRequired: 'karnataka',
    },
    additionalCondition: {
      en: 'Must reside ≥ 5 km from college & not allotted a govt hostel (Cat-2A/3A/3B cap ₹1L)',
      kn: 'ಕಾಲೇಜಿನಿಂದ ≥ 5 ಕಿ.ಮೀ ದೂರವಿರಬೇಕು ಮತ್ತು ಸರ್ಕಾರಿ ಹಾಸ್ಟೆಲ್ ಸಿಕ್ಕಿರಬಾರದು (2A/3A/3B ಮಿತಿ ₹1 ಲಕ್ಷ)',
    },
    stackingNote: {
      en: 'Can be claimed alongside SSP Tuition Fee Concession on the same SSP profile.',
      kn: 'ಒಂದೇ SSP ಪ್ರೊಫೈಲ್‌ನಲ್ಲಿ SSP ಶುಲ್ಕ ರಿಯಾಯಿತಿ ಜೊತೆಗೆ ಪಡೆಯಬಹುದು.',
    },
    requiredDocuments: [
      DOCS.aadhaar,
      DOCS.rd_caste_income,
      DOCS.rent_hostel_proof,
      DOCS.college_bonafide,
      DOCS.bank_npci,
    ],
  },
  {
    id: 'ssp-minority-postmatric',
    title: {
      en: 'Karnataka SSP Minority Welfare Post-Matric & Fee Reimbursement',
      kn: 'ಕರ್ನಾಟಕ SSP ಅಲ್ಪಸಂಖ್ಯಾತರ ಕಲ್ಯಾಣ ಮೆಟ್ರಿಕ್ ನಂತರದ ವಿದ್ಯಾರ್ಥಿವೇತನ',
    },
    shortDescription: {
      en: 'Scholarship and tuition fee reimbursement via SSP for Muslim, Christian, Jain, Buddhist, Sikh, and Parsi students in Karnataka.',
      kn: 'ಕರ್ನಾಟಕದ ಮುಸ್ಲಿಂ, ಕ್ರಿಶ್ಚಿಯನ್, ಜೈನ, ಬೌದ್ಧ, ಸಿಖ್ ಮತ್ತು ಪಾರ್ಸಿ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ SSP ಮೂಲಕ ಶುಲ್ಕ ಮರುಪಾವತಿ ಮತ್ತು ವಿದ್ಯಾರ್ಥಿವೇತನ.',
    },
    department: {
      en: 'Directorate of Minorities, Govt of Karnataka',
      kn: 'ಅಲ್ಪಸಂಖ್ಯಾತರ ನಿರ್ದೇಶನಾಲಯ, ಕರ್ನಾಟಕ ಸರ್ಕಾರ',
    },
    portalType: 'Karnataka SSP',
    benefitAmount: {
      en: 'Up to ₹25,000/yr (Course-wise Fee + Maintenance)',
      kn: 'ವರ್ಷಕ್ಕೆ ₹25,000 ವರೆಗೆ (ಶುಲ್ಕ + ನಿರ್ವಹಣೆ)',
    },
    annualEstimateInr: 25000,
    deadline: { en: 'Dec 30, 2026', kn: 'ಡಿಸೆಂಬರ್ 30, 2026' },
    deadlineIso: '2026-12-30',
    officialUrl: 'https://ssp.postmatric.karnataka.gov.in/',
    rules: {
      educationLevels: ['puc', 'diploma', 'ug', 'pg'],
      categories: ['minority'],
      maxIncomeLakhs: 2.5,
      genders: ['male', 'female', 'other'],
      residentialStatus: ['day_scholar', 'hosteller'],
      domicileRequired: 'karnataka',
    },
    stackingNote: {
      en: 'Do not duplicate with Central NSP Minority Post-Matric if active in the same year.',
      kn: 'ಅದೇ ವರ್ಷದಲ್ಲಿ ಕೇಂದ್ರ NSP ಅಲ್ಪಸಂಖ್ಯಾತ ಯೋಜನೆ ಜೊತೆ ದ್ವಿಗುಣ ಪಡೆಯಬೇಡಿ.',
    },
    requiredDocuments: [
      DOCS.aadhaar,
      DOCS.minority_declaration,
      DOCS.rd_income,
      DOCS.prev_marks,
      DOCS.college_bonafide,
      DOCS.bank_npci,
    ],
  },
  {
    id: 'ssp-dte-technical',
    title: {
      en: 'Karnataka SSP Technical Education (DTE) Scholarship',
      kn: 'ಕರ್ನಾಟಕ SSP ತಾಂತ್ರಿಕ ಶಿಕ್ಷಣ ಇಲಾಖೆ (DTE) ವಿದ್ಯಾರ್ಥಿವೇತನ',
    },
    shortDescription: {
      en: 'Financial support and fee concession for Diploma, B.E., B.Tech, and B.Arch students admitted through CET/diploma lateral entry in Karnataka.',
      kn: 'ಸಿಇಟಿ / ಡಿಪ್ಲೊಮಾ ಮೂಲಕ ಪ್ರವೇಶ ಪಡೆದ ಡಿಪ್ಲೊಮಾ, ಬಿ.ಇ., ಬಿ.ಟೆಕ್ ಮತ್ತು ಬಿ.ಆರ್ಕ್ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ತಾಂತ್ರಿಕ ಶಿಕ್ಷಣ ಇಲಾಖೆಯ ಆರ್ಥಿಕ ನೆರವು.',
    },
    department: {
      en: 'Department of Technical Education (DTE), Karnataka',
      kn: 'ತಾಂತ್ರಿಕ ಶಿಕ್ಷಣ ಇಲಾಖೆ (DTE), ಕರ್ನಾಟಕ',
    },
    portalType: 'Karnataka SSP',
    benefitAmount: {
      en: '₹10,000 – ₹25,000/yr (Tuition Fee Concession)',
      kn: '₹10,000 – ₹25,000/ವರ್ಷ (ಬೋಧನಾ ಶುಲ್ಕ ರಿಯಾಯಿತಿ)',
    },
    annualEstimateInr: 18000,
    deadline: { en: 'Dec 31, 2026', kn: 'ಡಿಸೆಂಬರ್ 31, 2026' },
    deadlineIso: '2026-12-31',
    officialUrl: 'https://ssp.postmatric.karnataka.gov.in/',
    rules: {
      educationLevels: ['diploma', 'ug'],
      categories: ['sc', 'st', 'obc', 'minority', 'general'],
      maxIncomeLakhs: 8.0,
      genders: ['male', 'female', 'other'],
      residentialStatus: ['day_scholar', 'hosteller'],
      domicileRequired: 'karnataka',
    },
    additionalCondition: {
      en: 'Enrolled in AICTE-approved Diploma or B.E./B.Tech course',
      kn: 'AICTE ಮಾನ್ಯತೆ ಪಡೆದ ಡಿಪ್ಲೊಮಾ ಅಥವಾ ಬಿ.ಇ./ಬಿ.ಟೆಕ್ ಕೋರ್ಸ್‌ನಲ್ಲಿ ವ್ಯಾಸಂಗ',
    },
    requiredDocuments: [
      DOCS.aadhaar,
      DOCS.rd_income,
      DOCS.prev_marks,
      DOCS.college_bonafide,
      DOCS.bank_npci,
    ],
  },
  {
    id: 'seva-construction-workers',
    title: {
      en: 'Karnataka Building & Other Construction Workers Educational Assistance',
      kn: 'ಕರ್ನಾಟಕ ಕಟ್ಟಡ ಮತ್ತು ಇತರೆ ನಿರ್ಮಾಣ ಕಾರ್ಮಿಕರ ಶೈಕ್ಷಣಿಕ ಸಹಾಯಧನ',
    },
    shortDescription: {
      en: 'Annual education grant from KBOCWWB for children of registered construction workers across school, PUC, Diploma, and Degree levels.',
      kn: 'ನೋಂದಾಯಿತ ಕಟ್ಟಡ ಕಾರ್ಮಿಕರ ಮಕ್ಕಳಿಗೆ ಶಾಲೆ, ಪಿಯುಸಿ, ಡಿಪ್ಲೊಮಾ ಮತ್ತು ಪದವಿ ಶಿಕ್ಷಣಕ್ಕಾಗಿ KBOCWWB ವಾರ್ಷಿಕ ಶೈಕ್ಷಣಿಕ ನೆರವು.',
    },
    department: {
      en: 'Karnataka Labour Dept (KBOCWWB)',
      kn: 'ಕರ್ನಾಟಕ ಕಾರ್ಮಿಕ ಇಲಾಖೆ (KBOCWWB)',
    },
    portalType: 'Karnataka SSP',
    benefitAmount: {
      en: '₹5,000/yr (School) up to Full Tuition Fee (Degree/Med)',
      kn: '₹5,000/ವರ್ಷ (ಶಾಲೆ) ರಿಂದ ಪೂರ್ಣ ಬೋಧನಾ ಶುಲ್ಕ (ಪದವಿ/ವೈದ್ಯಕೀಯ)',
    },
    annualEstimateInr: 15000,
    deadline: { en: 'Jan 31, 2027', kn: 'ಜನವರಿ 31, 2027' },
    deadlineIso: '2027-01-31',
    officialUrl: 'https://ssp.postmatric.karnataka.gov.in/',
    rules: {
      educationLevels: ['pre_matric', 'puc', 'diploma', 'ug', 'pg'],
      categories: ['sc', 'st', 'obc', 'minority', 'general'],
      maxIncomeLakhs: null,
      genders: ['male', 'female', 'other'],
      residentialStatus: ['day_scholar', 'hosteller'],
      domicileRequired: 'karnataka',
      requiresOccupation: 'construction_worker',
    },
    additionalCondition: {
      en: 'Parent must hold an active KBOCWWB Construction Worker card (up to 2 children)',
      kn: 'ಪೋಷಕರು ಸಕ್ರಿಯ KBOCWWB ಕಟ್ಟಡ ಕಾರ್ಮಿಕ ಕಾರ್ಡ್ ಹೊಂದಿರಬೇಕು (ಗರಿಷ್ಠ 2 ಮಕ್ಕಳಿಗೆ)',
    },
    requiredDocuments: [
      DOCS.aadhaar,
      DOCS.labour_card,
      DOCS.prev_marks,
      DOCS.college_bonafide,
      DOCS.bank_npci,
    ],
  },
  {
    id: 'welfare-ksbdb-sandeepani',
    title: {
      en: 'Karnataka State Brahmin Development Board (KSBDB) Sandeepani / Vidyarthi',
      kn: 'ಕರ್ನಾಟಕ ರಾಜ್ಯ ಬ್ರಾಹ್ಮಣ ಅಭಿವೃದ್ಧಿ ಮಂಡಳಿ (KSBDB) ಸಂದೀಪನಿ / ವಿದ್ಯಾರ್ಥಿ ವೇತನ',
    },
    shortDescription: {
      en: 'Merit-cum-means scholarship and fee assistance for economically weaker (EWS) students belonging to the Brahmin community admitted on merit in Karnataka.',
      kn: 'ಕರ್ನಾಟಕದಲ್ಲಿ ಮೆರಿಟ್ ಸೀಟಿನಲ್ಲಿ ಪ್ರವೇಶ ಪಡೆದ ಆರ್ಥಿಕವಾಗಿ ಹಿಂದುಳಿದ (EWS) ಬ್ರಾಹ್ಮಣ ಸಮುದಾಯದ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಶೈಕ್ಷಣಿಕ ಸಹಾಯಧನ.',
    },
    department: {
      en: 'Karnataka State Brahmin Development Board',
      kn: 'ಕರ್ನಾಟಕ ರಾಜ್ಯ ಬ್ರಾಹ್ಮಣ ಅಭಿವೃದ್ಧಿ ಮಂಡಳಿ',
    },
    portalType: 'Karnataka SSP',
    benefitAmount: {
      en: 'Approx. ₹15,000/yr + Partial Fee Aid',
      kn: 'ಸುಮಾರು ₹15,000/ವರ್ಷ + ಭಾಗಶಃ ಶುಲ್ಕ ನೆರವು',
    },
    annualEstimateInr: 15000,
    deadline: { en: 'Dec 31, 2026', kn: 'ಡಿಸೆಂಬರ್ 31, 2026' },
    deadlineIso: '2026-12-31',
    officialUrl: 'https://ssp.postmatric.karnataka.gov.in/',
    rules: {
      educationLevels: ['puc', 'diploma', 'ug', 'pg'],
      categories: ['general'],
      maxIncomeLakhs: 8.0,
      genders: ['male', 'female', 'other'],
      residentialStatus: ['day_scholar', 'hosteller'],
      domicileRequired: 'karnataka',
      minMarksPercent: 60,
    },
    additionalCondition: {
      en: 'For Brahmin community (EWS < ₹8L, merit/CET seat) with ≥ 60% marks',
      kn: 'ಬ್ರಾಹ್ಮಣ ಸಮುದಾಯ (EWS < ₹8 ಲಕ್ಷ, ಮೆರಿಟ್/CET ಸೀಟು) ಮತ್ತು ≥ 60% ಅಂಕಗಳು',
    },
    requiredDocuments: [
      DOCS.aadhaar,
      DOCS.rd_income,
      DOCS.prev_marks,
      DOCS.college_bonafide,
      DOCS.bank_npci,
    ],
  },
  {
    id: 'welfare-kacdc-arivu',
    title: {
      en: 'Karnataka Arya Vysya Community Development Corp (KACDC) Education Aid',
      kn: 'ಕರ್ನಾಟಕ ಆರ್ಯ ವೈಶ್ಯ ಸಮುದಾಯ ಅಭಿವೃದ್ಧಿ ನಿಗಮ (KACDC) ಶೈಕ್ಷಣಿಕ ನೆರವು',
    },
    shortDescription: {
      en: 'Education assistance and Arivu support for economically weaker Arya Vysya students pursuing higher & professional courses in Karnataka.',
      kn: 'ಉನ್ನತ ಮತ್ತು ವೃತ್ತಿಪರ ಕೋರ್ಸ್ ವ್ಯಾಸಂಗ ಮಾಡುತ್ತಿರುವ ಆರ್ಥಿಕವಾಗಿ ದುರ್ಬಲ ಆರ್ಯ ವೈಶ್ಯ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಶೈಕ್ಷಣಿಕ ಸಹಾಯಧನ.',
    },
    department: {
      en: 'KACDC, Govt of Karnataka',
      kn: 'ಕರ್ನಾಟಕ ಆರ್ಯ ವೈಶ್ಯ ಸಮುದಾಯ ಅಭಿವೃದ್ಧಿ ನಿಗಮ',
    },
    portalType: 'Karnataka SSP',
    benefitAmount: {
      en: '₹10,000 – ₹30,000/yr (Support / Subsidized Aid)',
      kn: '₹10,000 – ₹30,000/ವರ್ಷ (ಸಹಾಯಧನ)',
    },
    annualEstimateInr: 20000,
    deadline: { en: 'Jan 31, 2027', kn: 'ಜನವರಿ 31, 2027' },
    deadlineIso: '2027-01-31',
    officialUrl: 'https://ssp.postmatric.karnataka.gov.in/',
    rules: {
      educationLevels: ['diploma', 'ug', 'pg'],
      categories: ['general'],
      maxIncomeLakhs: 8.0,
      genders: ['male', 'female', 'other'],
      residentialStatus: ['day_scholar', 'hosteller'],
      domicileRequired: 'karnataka',
    },
    additionalCondition: {
      en: 'For Arya Vysya community students with valid EWS/Income proof',
      kn: 'ಮಾನ್ಯ EWS/ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ ಹೊಂದಿರುವ ಆರ್ಯ ವೈಶ್ಯ ಸಮುದಾಯದ ವಿದ್ಯಾರ್ಥಿಗಳು',
    },
    requiredDocuments: [
      DOCS.aadhaar,
      DOCS.rd_income,
      DOCS.prev_marks,
      DOCS.college_bonafide,
      DOCS.bank_npci,
    ],
  },
  {
    id: 'nsp-central-sector',
    title: {
      en: 'Central Sector Scheme of Scholarship for College & University Students',
      kn: 'ಕಾಲೇಜು ಮತ್ತು ವಿಶ್ವವಿದ್ಯಾಲಯ ವಿದ್ಯಾರ್ಥಿಗಳ ಕೇಂದ್ರ ವಲಯ ವಿದ್ಯಾರ್ಥಿವೇತನ (CSSS)',
    },
    shortDescription: {
      en: 'Merit scholarship by Dept of Higher Education for top Class 12 board rankers pursuing regular degree or postgraduate courses across India.',
      kn: '12ನೇ ತರಗತಿಯಲ್ಲಿ ಶೇ.80 ಕ್ಕಿಂತ ಹೆಚ್ಚು ಅಂಕ ಪಡೆದು ಪದವಿ ಅಥವಾ ಸ್ನಾತಕೋತ್ತರ ವ್ಯಾಸಂಗ ಮಾಡುತ್ತಿರುವ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಕೇಂದ್ರ ಸರ್ಕಾರದ ವಿದ್ಯಾರ್ಥಿವೇತನ.',
    },
    department: {
      en: 'Ministry of Education, Govt of India',
      kn: 'ಶಿಕ್ಷಣ ಸಚಿವಾಲಯ, ಭಾರತ ಸರ್ಕಾರ',
    },
    portalType: 'National Portal (NSP)',
    benefitAmount: {
      en: '₹12,000/yr (UG) · ₹20,000/yr (PG)',
      kn: '₹12,000/ವರ್ಷ (ಪದವಿ) · ₹20,000/ವರ್ಷ (PG)',
    },
    annualEstimateInr: 12000,
    deadline: { en: 'Dec 31, 2026', kn: 'ಡಿಸೆಂಬರ್ 31, 2026' },
    deadlineIso: '2026-12-31',
    officialUrl: 'https://scholarships.gov.in/',
    rules: {
      educationLevels: ['ug', 'pg'],
      categories: ['sc', 'st', 'obc', 'minority', 'general'],
      maxIncomeLakhs: 4.5,
      genders: ['male', 'female', 'other'],
      residentialStatus: ['day_scholar', 'hosteller'],
      domicileRequired: 'all',
      minMarksPercent: 80,
    },
    additionalCondition: {
      en: 'Must be above 80th percentile in Class 12 board exams',
      kn: '12ನೇ ತರಗತಿ ಪರೀಕ್ಷೆಯಲ್ಲಿ 80ನೇ ಪರ್ಸೆಂಟೈಲ್‌ಗಿಂತ ಮೇಲ್ಪಟ್ಟ ಅಂಕ ಕಡ್ಡಾಯ',
    },
    stackingNote: {
      en: 'Generally only one Central NSP merit scholarship can be availed per academic year.',
      kn: 'ಸಾಮಾನ್ಯವಾಗಿ ವರ್ಷಕ್ಕೆ ಒಂದು ಕೇಂದ್ರ NSP ಮೆರಿಟ್ ವಿದ್ಯಾರ್ಥಿವೇತನ ಮಾತ್ರ ಪಡೆಯಬಹುದು.',
    },
    requiredDocuments: [
      DOCS.aadhaar,
      DOCS.nsp_otr,
      DOCS.rd_income,
      DOCS.prev_marks,
      DOCS.college_bonafide,
      DOCS.bank_npci,
    ],
  },
  {
    id: 'nsp-aicte-pragati',
    title: {
      en: 'AICTE Pragati Scholarship for Girl Students',
      kn: 'ವಿದ್ಯಾರ್ಥಿನಿಯರಿಗಾಗಿ AICTE ಪ್ರಗತಿ ವಿದ್ಯಾರ್ಥಿವೇತನ',
    },
    shortDescription: {
      en: 'Flagship ₹50,000 annual grant for female students admitted to AICTE-approved Technical Degree or Diploma courses across India.',
      kn: 'AICTE ಮಾನ್ಯತೆ ಪಡೆದ ತಾಂತ್ರಿಕ ಪದವಿ ಅಥವಾ ಡಿಪ್ಲೊಮಾ ಕೋರ್ಸ್‌ಗಳಿಗೆ ಪ್ರವೇಶ ಪಡೆದ ವಿದ್ಯಾರ್ಥಿನಿಯರಿಗೆ ವರ್ಷಕ್ಕೆ ₹50,000 ವಿದ್ಯಾರ್ಥಿವೇತನ.',
    },
    department: {
      en: 'AICTE · Ministry of Education',
      kn: 'AICTE · ಕೇಂದ್ರ ಶಿಕ್ಷಣ ಸಚಿವಾಲಯ',
    },
    portalType: 'National Portal (NSP)',
    benefitAmount: {
      en: '₹50,000/yr (Up to 4 years)',
      kn: '₹50,000/ವರ್ಷ (4 ವರ್ಷಗಳವರೆಗೆ)',
    },
    annualEstimateInr: 50000,
    deadline: { en: 'Dec 31, 2026', kn: 'ಡಿಸೆಂಬರ್ 31, 2026' },
    deadlineIso: '2026-12-31',
    officialUrl: 'https://scholarships.gov.in/',
    rules: {
      educationLevels: ['diploma', 'ug'],
      categories: ['sc', 'st', 'obc', 'minority', 'general'],
      maxIncomeLakhs: 8.0,
      genders: ['female'],
      residentialStatus: ['day_scholar', 'hosteller'],
      domicileRequired: 'all',
    },
    additionalCondition: {
      en: 'For First/Second-year lateral entry technical Degree/Diploma girls',
      kn: 'ತಾಂತ್ರಿಕ ಪದವಿ / ಡಿಪ್ಲೊಮಾ ಮೊದಲ ಅಥವಾ ಲ್ಯಾಟರಲ್ ಎಂಟ್ರಿ ವಿದ್ಯಾರ್ಥಿನಿಯರಿಗೆ',
    },
    stackingNote: {
      en: 'Cannot be combined with other AICTE / Central NSP tuition scholarships.',
      kn: 'ಇತರೆ AICTE / ಕೇಂದ್ರ NSP ವಿದ್ಯಾರ್ಥಿವೇತನಗಳೊಂದಿಗೆ ಸಂಯೋಜಿಸುವಂತಿಲ್ಲ.',
    },
    requiredDocuments: [
      DOCS.aadhaar,
      DOCS.nsp_otr,
      DOCS.rd_income,
      DOCS.prev_marks,
      DOCS.college_bonafide,
      DOCS.bank_npci,
    ],
  },
  {
    id: 'nsp-aicte-saksham',
    title: {
      en: 'AICTE Saksham Scholarship for Specially-Abled Students',
      kn: 'ವಿಶೇಷಚೇತನ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ AICTE ಸಕ್ಷಮ್ ವಿದ್ಯಾರ್ಥಿವೇತನ',
    },
    shortDescription: {
      en: 'Encouragement scholarship of ₹50,000 per year for specially-abled students (disability ≥ 40%) pursuing AICTE technical Degree or Diploma.',
      kn: 'ತಾಂತ್ರಿಕ ಪದವಿ ಅಥವಾ ಡಿಪ್ಲೊಮಾ ವ್ಯಾಸಂಗ ಮಾಡುತ್ತಿರುವ ≥ 40% ಅಂಗವಿಕಲತೆ ಹೊಂದಿರುವ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ವರ್ಷಕ್ಕೆ ₹50,000 ಸಹಾಯಧನ.',
    },
    department: {
      en: 'AICTE · Ministry of Education',
      kn: 'AICTE · ಕೇಂದ್ರ ಶಿಕ್ಷಣ ಸಚಿವಾಲಯ',
    },
    portalType: 'National Portal (NSP)',
    benefitAmount: {
      en: '₹50,000/yr (All eligible PwD applicants)',
      kn: '₹50,000/ವರ್ಷ (ಎಲ್ಲಾ ಅರ್ಹ ವಿಶೇಷಚೇತನ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ)',
    },
    annualEstimateInr: 50000,
    deadline: { en: 'Dec 31, 2026', kn: 'ಡಿಸೆಂಬರ್ 31, 2026' },
    deadlineIso: '2026-12-31',
    officialUrl: 'https://scholarships.gov.in/',
    rules: {
      educationLevels: ['diploma', 'ug'],
      categories: ['sc', 'st', 'obc', 'minority', 'general'],
      maxIncomeLakhs: 8.0,
      genders: ['male', 'female', 'other'],
      residentialStatus: ['day_scholar', 'hosteller'],
      domicileRequired: 'all',
      requiresPwD: true,
    },
    additionalCondition: {
      en: 'Requires valid UDID / Disability Certificate (≥ 40%)',
      kn: 'ಮಾನ್ಯ UDID / ಅಂಗವಿಕಲತೆ ಪ್ರಮಾಣಪತ್ರ (≥ 40%) ಕಡ್ಡಾಯ',
    },
    stackingNote: {
      en: 'All eligible PwD technical students receive Saksham; choose Saksham OR PwD Post-Matric.',
      kn: 'ಎಲ್ಲಾ ಅರ್ಹ PwD ತಾಂತ್ರಿಕ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಸಿಗುತ್ತದೆ; ಸಕ್ಷಮ್ ಅಥವಾ PwD ಮೆಟ್ರಿಕ್ ನಂತರದ ಒಂದನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
    },
    requiredDocuments: [
      DOCS.aadhaar,
      DOCS.nsp_otr,
      DOCS.udid_disability,
      DOCS.rd_income,
      DOCS.college_bonafide,
      DOCS.bank_npci,
    ],
  },
  {
    id: 'nsp-aicte-swanath',
    title: {
      en: 'AICTE Swanath Scholarship Scheme',
      kn: 'AICTE ಸ್ವನಾಥ್ ವಿದ್ಯಾರ್ಥಿವೇತನ ಯೋಜನೆ',
    },
    shortDescription: {
      en: 'Provides ₹50,000 per annum to orphan students, children of Armed Forces/Central Paramilitary martyrs, or students who lost parents to COVID-19.',
      kn: 'ಅನಾಥ ವಿದ್ಯಾರ್ಥಿಗಳು, ಸಶಸ್ತ್ರ ಪಡೆ ಹುತಾತ್ಮರ ಮಕ್ಕಳು ಅಥವಾ ಕೋವಿಡ್-19 ನಿಂದ ಪೋಷಕರನ್ನು ಕಳೆದುಕೊಂಡ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ವರ್ಷಕ್ಕೆ ₹50,000 ನೆರವು.',
    },
    department: {
      en: 'AICTE · Ministry of Education',
      kn: 'AICTE · ಕೇಂದ್ರ ಶಿಕ್ಷಣ ಸಚಿವಾಲಯ',
    },
    portalType: 'National Portal (NSP)',
    benefitAmount: {
      en: '₹50,000/yr (Degree & Diploma)',
      kn: '₹50,000/ವರ್ಷ (ಪದವಿ ಮತ್ತು ಡಿಪ್ಲೊಮಾ)',
    },
    annualEstimateInr: 50000,
    deadline: { en: 'Dec 31, 2026', kn: 'ಡಿಸೆಂಬರ್ 31, 2026' },
    deadlineIso: '2026-12-31',
    officialUrl: 'https://scholarships.gov.in/',
    rules: {
      educationLevels: ['diploma', 'ug'],
      categories: ['sc', 'st', 'obc', 'minority', 'general'],
      maxIncomeLakhs: 8.0,
      genders: ['male', 'female', 'other'],
      residentialStatus: ['day_scholar', 'hosteller'],
      domicileRequired: 'all',
    },
    additionalCondition: {
      en: 'For orphans or wards of Armed Forces martyrs / COVID-19 bereaved',
      kn: 'ಅನಾಥರು ಅಥವಾ ಹುತಾತ್ಮ ಯೋಧರ / ಕೋವಿಡ್-19 ಪೀಡಿತ ಕುಟುಂಬದ ಮಕ್ಕಳಿಗೆ',
    },
    requiredDocuments: [
      DOCS.aadhaar,
      DOCS.nsp_otr,
      DOCS.rd_income,
      DOCS.prev_marks,
      DOCS.college_bonafide,
      DOCS.bank_npci,
    ],
  },
  {
    id: 'nsp-pm-yasasvi',
    title: {
      en: 'PM-YASASVI Post-Matric Scholarship for OBC, EBC & DNT Students',
      kn: 'OBC, EBC ಮತ್ತು DNT ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ PM-YASASVI ಮೆಟ್ರಿಕ್ ನಂತರದ ವಿದ್ಯಾರ್ಥಿವೇತನ',
    },
    shortDescription: {
      en: 'Central post-matric financial support covering tuition fees and academic allowance for OBC, Economically Backward Class, and DNT students.',
      kn: 'OBC, ಆರ್ಥಿಕವಾಗಿ ಹಿಂದುಳಿದ (EBC) ಮತ್ತು DNT ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಬೋಧನಾ ಶುಲ್ಕ ಮತ್ತು ಶೈಕ್ಷಣಿಕ ಭತ್ಯೆ ನೀಡುವ ಕೇಂದ್ರ ಯೋಜನೆ.',
    },
    department: {
      en: 'Ministry of Social Justice & Empowerment',
      kn: 'ಸಾಮಾಜಿಕ ನ್ಯಾಯ ಮತ್ತು ಸಬಲೀಕರಣ ಸಚಿವಾಲಯ',
    },
    portalType: 'National Portal (NSP)',
    benefitAmount: {
      en: 'Up to ₹20,000/yr (Tuition + Academic Allowance)',
      kn: 'ವರ್ಷಕ್ಕೆ ₹20,000 ವರೆಗೆ (ಬೋಧನಾ ಶುಲ್ಕ + ಭತ್ಯೆ)',
    },
    annualEstimateInr: 20000,
    deadline: { en: 'Jan 15, 2027', kn: 'ಜನವರಿ 15, 2027' },
    deadlineIso: '2027-01-15',
    officialUrl: 'https://scholarships.gov.in/',
    rules: {
      educationLevels: ['puc', 'diploma', 'ug', 'pg'],
      categories: ['obc', 'general'],
      maxIncomeLakhs: 2.5,
      genders: ['male', 'female', 'other'],
      residentialStatus: ['day_scholar', 'hosteller'],
      domicileRequired: 'all',
    },
    additionalCondition: {
      en: 'General students eligible only under EBC (income ≤ ₹2.5L)',
      kn: 'ಸಾಮಾನ್ಯ ವರ್ಗದವರು EBC (ಆದಾಯ ≤ ₹2.5 ಲಕ್ಷ) ಅಡಿಯಲ್ಲಿ ಮಾತ್ರ ಅರ್ಹರು',
    },
    stackingNote: {
      en: 'Do not duplicate with Karnataka SSP OBC Post-Matric in the same academic year.',
      kn: 'ಒಂದೇ ಶೈಕ್ಷಣಿಕ ವರ್ಷದಲ್ಲಿ ಕರ್ನಾಟಕ SSP OBC ಜೊತೆ ದ್ವಿಗುಣ ಅರ್ಜಿ ಸಲ್ಲಿಸಬೇಡಿ.',
    },
    requiredDocuments: [
      DOCS.aadhaar,
      DOCS.nsp_otr,
      DOCS.rd_caste_income,
      DOCS.prev_marks,
      DOCS.college_bonafide,
      DOCS.bank_npci,
    ],
  },
  {
    id: 'nsp-nmms',
    title: {
      en: 'National Means-cum-Merit Scholarship (NMMS)',
      kn: 'ರಾಷ್ಟ್ರೀಯ ಸಾಧನ-ಕಮ್-ಮೆರಿಟ್ ವಿದ್ಯಾರ್ಥಿವೇತನ (NMMS)',
    },
    shortDescription: {
      en: 'Awards ₹12,000 per year from Class 9 through Class 12 (PUC) to meritorious students from government and aided schools.',
      kn: 'ಸರ್ಕಾರಿ ಮತ್ತು ಅನುದಾನಿತ ಶಾಲೆಗಳ ಪ್ರತಿಭಾವಂತ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ 9ನೇ ತರಗತಿಯಿಂದ 12ನೇ ತರಗತಿವರೆಗೆ ವರ್ಷಕ್ಕೆ ₹12,000 ವಿದ್ಯಾರ್ಥಿವೇತನ.',
    },
    department: {
      en: 'Dept of School Education & Literacy, Govt of India',
      kn: 'ಶಾಲಾ ಶಿಕ್ಷಣ ಮತ್ತು ಸಾಕ್ಷರತಾ ಇಲಾಖೆ, ಭಾರತ ಸರ್ಕಾರ',
    },
    portalType: 'National Portal (NSP)',
    benefitAmount: {
      en: '₹12,000/yr (₹1,000/month)',
      kn: '₹12,000/ವರ್ಷ (ತಿಂಗಳಿಗೆ ₹1,000)',
    },
    annualEstimateInr: 12000,
    deadline: { en: 'Dec 31, 2026', kn: 'ಡಿಸೆಂಬರ್ 31, 2026' },
    deadlineIso: '2026-12-31',
    officialUrl: 'https://scholarships.gov.in/',
    rules: {
      educationLevels: ['pre_matric', 'puc'],
      categories: ['sc', 'st', 'obc', 'minority', 'general'],
      maxIncomeLakhs: 3.5,
      genders: ['male', 'female', 'other'],
      residentialStatus: ['day_scholar', 'hosteller'],
      domicileRequired: 'all',
      minMarksPercent: 60,
    },
    additionalCondition: {
      en: 'Requires qualifying NMMS Class 8 State Exam & Govt/Aided school study',
      kn: '8ನೇ ತರಗತಿ NMMS ರಾಜ್ಯ ಪರೀಕ್ಷೆಯಲ್ಲಿ ಉತ್ತೀರ್ಣತೆ ಮತ್ತು ಸರ್ಕಾರಿ/ಅನುದಾನಿತ ಶಾಲೆ',
    },
    requiredDocuments: [
      DOCS.aadhaar,
      DOCS.nsp_otr,
      DOCS.rd_income,
      DOCS.prev_marks,
      DOCS.bank_npci,
    ],
  },
  {
    id: 'welfare-klwb-scholarship',
    title: {
      en: 'Karnataka Labour Welfare Board Scholarship',
      kn: 'ಕರ್ನಾಟಕ ಕಾರ್ಮಿಕ ಕಲ್ಯಾಣ ಮಂಡಳಿ ವಿದ್ಯಾರ್ಥಿವೇತನ',
    },
    shortDescription: {
      en: 'Educational assistance for wards of organized-sector factory, shop, and establishment workers contributing to Karnataka Labour Welfare Fund.',
      kn: 'ಕರ್ನಾಟಕ ಕಾರ್ಮಿಕ ಕಲ್ಯಾಣ ನಿಧಿಗೆ ವಂತಿಗೆ ಪಾವತಿಸುವ ಕಾರ್ಖಾನೆ, ಅಂಗಡಿ ಮತ್ತು ಸಂಸ್ಥೆಗಳ ಕಾರ್ಮಿಕರ ಮಕ್ಕಳಿಗೆ ಶೈಕ್ಷಣಿಕ ನೆರವು.',
    },
    department: {
      en: 'Karnataka Labour Welfare Board (KLWB)',
      kn: 'ಕರ್ನಾಟಕ ಕಾರ್ಮಿಕ ಕಲ್ಯಾಣ ಮಂಡಳಿ (KLWB)',
    },
    portalType: 'Seva Sindhu / Welfare',
    benefitAmount: {
      en: '₹6,000 – ₹11,000/yr',
      kn: '₹6,000 – ₹11,000/ವರ್ಷ',
    },
    annualEstimateInr: 8000,
    deadline: { en: 'Jan 31, 2027', kn: 'ಜನವರಿ 31, 2027' },
    deadlineIso: '2027-01-31',
    officialUrl: 'https://klwbapps.karnataka.gov.in/',
    rules: {
      educationLevels: ['pre_matric', 'puc', 'diploma', 'ug', 'pg'],
      categories: ['sc', 'st', 'obc', 'minority', 'general'],
      maxIncomeLakhs: 4.2,
      genders: ['male', 'female', 'other'],
      residentialStatus: ['day_scholar', 'hosteller'],
      domicileRequired: 'karnataka',
      requiresOccupation: 'labour_welfare',
    },
    additionalCondition: {
      en: 'Parent must contribute to KLWB (50% prev marks Gen; 45% SC/ST/Cat-1)',
      kn: 'ಪೋಷಕರು KLWB ವಂತಿಗೆ ಪಾವತಿಸಿರಬೇಕು (50% ಅಂಕ ಸಾಮಾನ್ಯ; 45% SC/ST/ಪ್ರ.1)',
    },
    requiredDocuments: [
      DOCS.aadhaar,
      DOCS.labour_card,
      DOCS.rd_income,
      DOCS.prev_marks,
      DOCS.college_bonafide,
      DOCS.bank_npci,
    ],
  },
  {
    id: 'seva-gruha-lakshmi',
    title: {
      en: 'Karnataka Gruha Lakshmi Scheme',
      kn: 'ಕರ್ನಾಟಕ ಗೃಹ ಲಕ್ಷ್ಮಿ ಯೋಜನೆ',
    },
    shortDescription: {
      en: 'Direct financial assistance of ₹2,000 every month (₹24,000/yr) transferred via DBT to the female head of household listed on BPL/APL/Antyodaya ration cards.',
      kn: 'BPL/APL/ಅಂತ್ಯೋದಯ ಪಡಿತರ ಚೀಟಿಯಲ್ಲಿನ ಕುಟುಂಬದ ಯಜಮಾನಿ ಮಹಿಳೆಗೆ DBT ಮೂಲಕ ಪ್ರತಿ ತಿಂಗಳು ₹2,000 (ವರ್ಷಕ್ಕೆ ₹24,000) ಆರ್ಥಿಕ ನೆರವು.',
    },
    department: {
      en: 'Women & Child Development Dept, Karnataka',
      kn: 'ಮಹಿಳಾ ಮತ್ತು ಮಕ್ಕಳ ಅಭಿವೃದ್ಧಿ ಇಲಾಖೆ, ಕರ್ನಾಟಕ',
    },
    portalType: 'Seva Sindhu / Welfare',
    benefitAmount: {
      en: '₹24,000/yr (₹2,000/month via DBT)',
      kn: '₹24,000/ವರ್ಷ (ತಿಂಗಳಿಗೆ ₹2,000 DBT)',
    },
    annualEstimateInr: 24000,
    deadline: { en: 'Open Rolling Registration', kn: 'ನಿರಂತರ ನೋಂದಣಿ ಲಭ್ಯ' },
    deadlineIso: null,
    officialUrl: 'https://sevasindhugs.karnataka.gov.in/',
    rules: {
      educationLevels: ['pre_matric', 'puc', 'diploma', 'ug', 'pg'],
      categories: ['sc', 'st', 'obc', 'minority', 'general'],
      maxIncomeLakhs: 8.0,
      genders: ['female'],
      residentialStatus: ['day_scholar', 'hosteller'],
      domicileRequired: 'karnataka',
    },
    additionalCondition: {
      en: 'For female head of household on Ration Card (Non-IT / Non-GST taxpayer)',
      kn: 'ಪಡಿತರ ಚೀಟಿಯ ಯಜಮಾನಿ ಮಹಿಳೆಗೆ (ಆದಾಯ ತೆರಿಗೆ / GST ಪಾವತಿದಾರರಲ್ಲದವರು)',
    },
    stackingNote: {
      en: 'Family welfare entitlement; does not restrict student scholarships.',
      kn: 'ಕುಟುಂಬ ಕಲ್ಯಾಣ ಯೋಜನೆ; ವಿದ್ಯಾರ್ಥಿವೇತನಕ್ಕೆ ಯಾವುದೇ ಅಡ್ಡಿಯಿಲ್ಲ.',
    },
    requiredDocuments: [
      DOCS.aadhaar,
      DOCS.ration_card,
      DOCS.kutumba_id,
      DOCS.bank_npci,
    ],
  },
  {
    id: 'seva-yuva-nidhi',
    title: {
      en: 'Karnataka Yuva Nidhi Scheme',
      kn: 'ಕರ್ನಾಟಕ ಯುವ ನಿಧಿ ಯೋಜನೆ',
    },
    shortDescription: {
      en: 'Monthly unemployment allowance of ₹3,000 for recent Degree/PG graduates and ₹1,500 for Diploma holders for up to 24 months until employment.',
      kn: 'ಪದವಿ/PG ಪೂರ್ಣಗೊಳಿಸಿದವರಿಗೆ ತಿಂಗಳಿಗೆ ₹3,000 ಮತ್ತು ಡಿಪ್ಲೊಮಾ ಪೂರ್ಣಗೊಳಿಸಿದವರಿಗೆ ತಿಂಗಳಿಗೆ ₹1,500 ನಿರುದ್ಯೋಗ ಭತ್ಯೆ (24 ತಿಂಗಳವರೆಗೆ).',
    },
    department: {
      en: 'Skill Development & Livelihood Dept, Karnataka',
      kn: 'ಕೌಶಲ್ಯಾಭಿವೃದ್ಧಿ ಮತ್ತು ಜೀವನೋಪಾಯ ಇಲಾಖೆ, ಕರ್ನಾಟಕ',
    },
    portalType: 'Seva Sindhu / Welfare',
    benefitAmount: {
      en: '₹36,000/yr (Degree/PG) · ₹18,000/yr (Diploma)',
      kn: '₹36,000/ವರ್ಷ (ಪದವಿ/PG) · ₹18,000/ವರ್ಷ (ಡಿಪ್ಲೊಮಾ)',
    },
    annualEstimateInr: 36000,
    deadline: { en: 'Open Rolling Registration', kn: 'ನಿರಂತರ ನೋಂದಣಿ ಲಭ್ಯ' },
    deadlineIso: null,
    officialUrl: 'https://sevasindhugs.karnataka.gov.in/',
    rules: {
      educationLevels: ['diploma', 'ug', 'pg'],
      categories: ['sc', 'st', 'obc', 'minority', 'general'],
      maxIncomeLakhs: null,
      genders: ['male', 'female', 'other'],
      residentialStatus: ['day_scholar', 'hosteller'],
      domicileRequired: 'karnataka',
    },
    additionalCondition: {
      en: 'For graduates (2022–23 onwards) unemployed ≥ 6 months after passing; monthly self-declaration required',
      kn: '2022–23 ನಂತರ ಪದವಿ/ಡಿಪ್ಲೊಮಾ ಪಾಸಾಗಿ ≥ 6 ತಿಂಗಳು ಉದ್ಯೋಗವಿಲ್ಲದವರಿಗೆ; ಪ್ರತಿ ತಿಂಗಳು ಸ್ವಯಂ ಘೋಷಣೆ ಅಗತ್ಯ',
    },
    requiredDocuments: [
      DOCS.aadhaar,
      DOCS.degree_diploma_cert,
      DOCS.kutumba_id,
      DOCS.bank_npci,
    ],
  },
  {
    id: 'seva-shakti-annabhagya',
    title: {
      en: 'Karnataka Shakti & Anna Bhagya Family Welfare Guide',
      kn: 'ಕರ್ನಾಟಕ ಶಕ್ತಿ ಮತ್ತು ಅನ್ನ ಭಾಗ್ಯ ಕುಟುಂಬ ಕಲ್ಯಾಣ ಯೋಜನೆ ಮಾಹಿತಿ',
    },
    shortDescription: {
      en: 'Zero-ticket travel on KSRTC/BMTC non-AC buses for Karnataka women (Shakti) and 10 kg foodgrain / DBT entitlement per BPL family member (Anna Bhagya).',
      kn: 'ಕರ್ನಾಟಕದ ಮಹಿಳೆಯರಿಗೆ KSRTC/BMTC ಬಸ್‌ಗಳಲ್ಲಿ ಉಚಿತ ಪ್ರಯಾಣ (ಶಕ್ತಿ) ಮತ್ತು BPL ಕುಟುಂಬದ ಪ್ರತಿ ಸದಸ್ಯರಿಗೆ 10 ಕೆಜಿ ಆಹಾರ ಧಾನ್ಯ / DBT ನೆರವು (ಅನ್ನ ಭಾಗ್ಯ).',
    },
    department: {
      en: 'Transport & Food Civil Supplies Dept, Karnataka',
      kn: 'ಸಾರಿಗೆ ಮತ್ತು ಆಹಾರ ನಾಗರಿಕ ಸರಬರಾಜು ಇಲಾಖೆ, ಕರ್ನಾಟಕ',
    },
    portalType: 'Seva Sindhu / Welfare',
    benefitAmount: {
      en: 'Free Non-AC Bus Travel (Women) + 10 kg Grain / DBT',
      kn: 'ಉಚಿತ ಬಸ್ ಪ್ರಯಾಣ (ಮಹಿಳೆಯರು) + 10 ಕೆಜಿ ಧಾನ್ಯ / DBT',
    },
    annualEstimateInr: 6000,
    deadline: { en: 'Ongoing Citizen Entitlement', kn: 'ನಿರಂತರ ನಾಗರಿಕ ಸೌಲಭ್ಯ' },
    deadlineIso: null,
    officialUrl: 'https://sevasindhu.karnataka.gov.in/',
    rules: {
      educationLevels: ['pre_matric', 'puc', 'diploma', 'ug', 'pg'],
      categories: ['sc', 'st', 'obc', 'minority', 'general'],
      maxIncomeLakhs: null,
      genders: ['male', 'female', 'other'],
      residentialStatus: ['day_scholar', 'hosteller'],
      domicileRequired: 'karnataka',
    },
    additionalCondition: {
      en: 'Shakti applies to women; Anna Bhagya requires BPL/Antyodaya ration card',
      kn: 'ಶಕ್ತಿ ಮಹಿಳೆಯರಿಗೆ; ಅನ್ನ ಭಾಗ್ಯಕ್ಕೆ BPL/ಅಂತ್ಯೋದಯ ಪಡಿತರ ಚೀಟಿ ಅಗತ್ಯ',
    },
    stackingNote: {
      en: 'Citizen welfare benefit; completely stackable with all scholarships.',
      kn: 'ನಾಗರಿಕ ಕಲ್ಯಾಣ ಸೌಲಭ್ಯ; ಎಲ್ಲಾ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳೊಂದಿಗೆ ಪಡೆಯಬಹುದು.',
    },
    requiredDocuments: [DOCS.aadhaar, DOCS.ration_card, DOCS.kutumba_id],
  },
  {
    id: 'nsp-pwd-postmatric',
    title: {
      en: 'Post-Matric Scholarship for Students with Disabilities (NSP)',
      kn: 'ವಿಶೇಷಚೇತನ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಮೆಟ್ರಿಕ್ ನಂತರದ ವಿದ್ಯಾರ್ಥಿವೇತನ (NSP)',
    },
    shortDescription: {
      en: 'Central disability scholarship covering maintenance allowance, disability allowance, and compulsory fee reimbursement up to ₹1.5L/yr for Class 11 to PG.',
      kn: '11ನೇ ತರಗತಿಯಿಂದ ಸ್ನಾತಕೋತ್ತರ ವರೆಗಿನ ವಿಶೇಷಚೇತನ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ನಿರ್ವಹಣಾ ಭತ್ಯೆ, ಅಂಗವಿಕಲ ಭತ್ಯೆ ಮತ್ತು ಶುಲ್ಕ ಮರುಪಾವತಿ.',
    },
    department: {
      en: 'DEPwD · Ministry of Social Justice & Empowerment',
      kn: 'DEPwD · ಸಾಮಾಜಿಕ ನ್ಯಾಯ ಮತ್ತು ಸಬಲೀಕರಣ ಸಚಿವಾಲಯ',
    },
    portalType: 'National Portal (NSP)',
    benefitAmount: {
      en: '₹9,000 – ₹19,200/yr + Fee up to ₹1.5L',
      kn: '₹9,000 – ₹19,200/ವರ್ಷ + ₹1.5 ಲಕ್ಷದವರೆಗೆ ಶುಲ್ಕ',
    },
    annualEstimateInr: 19200,
    deadline: { en: 'Dec 31, 2026', kn: 'ಡಿಸೆಂಬರ್ 31, 2026' },
    deadlineIso: '2026-12-31',
    officialUrl: 'https://scholarships.gov.in/',
    rules: {
      educationLevels: ['puc', 'diploma', 'ug', 'pg'],
      categories: ['sc', 'st', 'obc', 'minority', 'general'],
      maxIncomeLakhs: 2.5,
      genders: ['male', 'female', 'other'],
      residentialStatus: ['day_scholar', 'hosteller'],
      domicileRequired: 'all',
      requiresPwD: true,
    },
    additionalCondition: {
      en: 'Requires valid UDID / Disability Certificate (≥ 40%)',
      kn: 'ಮಾನ್ಯ UDID / ಅಂಗವಿಕಲತೆ ಪ್ರಮಾಣಪತ್ರ (≥ 40%) ಕಡ್ಡಾಯ',
    },
    stackingNote: {
      en: 'If studying technical UG/Diploma, AICTE Saksham offers higher support (₹50,000/yr).',
      kn: 'ತಾಂತ್ರಿಕ ಪದವಿ/ಡಿಪ್ಲೊಮಾ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ AICTE ಸಕ್ಷಮ್ (₹50,000/ವರ್ಷ) ಹೆಚ್ಚಿನ ನೆರವು ನೀಡುತ್ತದೆ.',
    },
    requiredDocuments: [
      DOCS.aadhaar,
      DOCS.nsp_otr,
      DOCS.udid_disability,
      DOCS.rd_income,
      DOCS.prev_marks,
      DOCS.college_bonafide,
      DOCS.bank_npci,
    ],
  },
];
