export interface ReportStudent {
  name: string;
  usn: string;
}

export type ReportTemplateVariant =
  | 'cit_combined'
  | 'cit_part_a'
  | 'cit_part_b'
  | 'classic';

export interface ReportMetadata {
  institutionName: string;
  autonomousLine: string;
  affiliatedLine: string;
  addressLine: string;
  departmentLine: string;
  departmentShort: string;
  universityLine: string;
  reportTypeLabel: string;
  projectTitle: string;
  shortHeaderTitle: string;
  degreeName: string;
  degreeShortFooter: string;
  programmeName: string;
  courseCode: string;
  semesterLabel: string;
  courseLine: string;
  projectPhaseLine: string;
  academicYearCover: string;
  academicYearFooter: string;
  students: ReportStudent[];
  guideName: string;
  guideDesignation: string;
  coordinatorTitle: string;
  coordinatorName: string;
  hodName: string;
  principalName: string;
  chairmanName: string;
  submissionDate: string;
  submissionPlace: string;
  abstractText: string;
  includeAppendices: boolean;
  includeGuidelinesInCombined: boolean;
  githubRepoUrl: string;
  templateVariant: ReportTemplateVariant;
}

export const DEFAULT_REPORT_METADATA: ReportMetadata = {
  institutionName: 'CAMBRIDGE INSTITUTE OF TECHNOLOGY',
  autonomousLine: 'An Autonomous Institution',
  affiliatedLine: 'Affiliated to VTU',
  addressLine: 'K.R Puram Bengaluru-560036',
  departmentLine: 'Department of Computer Science and Engineering',
  departmentShort: 'CSE',
  universityLine: 'Visvesvaraya Technological University, Belagavi.',
  reportTypeLabel: 'Project Report on',
  projectTitle:
    'SCHEMEMATCH: BILINGUAL SCHOLARSHIP & GOVERNMENT SCHEME ELIGIBILITY CHECKER',
  shortHeaderTitle:
    'SchemeMatch – Scholarship & Govt Scheme Eligibility Checker',
  degreeName: 'Bachelor of Engineering',
  degreeShortFooter: 'B.E., Dept. of CSE, CITech',
  programmeName: 'Computer Science and Engineering',
  courseCode: '1BCP308',
  semesterLabel: 'III',
  courseLine: 'Community Project (1BCP308) — UN SDG 4: Quality Education',
  projectPhaseLine: 'community project (1BCP308)',
  academicYearCover: '2026-2027',
  academicYearFooter: '2026-27',
  students: [
    { name: 'ADARSH YALAGOUD', usn: 'DIP02' },
    { name: 'CHARAN A', usn: 'DIP05' },
    { name: 'DHILEEP KUMAR GM', usn: 'DIP07' },
  ],
  guideName: 'Mr. Surya B S',
  guideDesignation: 'Assistant Professor',
  coordinatorTitle: 'Project Coordinator',
  coordinatorName: 'Coordinator Name',
  hodName: 'Dr. Shreekanth M Prabhu',
  principalName: 'Dr. B V Ravishankar',
  chairmanName: 'Shri. D. K. Mohan',
  submissionDate: '',
  submissionPlace: 'Bengaluru',
  includeAppendices: true,
  includeGuidelinesInCombined: false,
  githubRepoUrl: '',
  templateVariant: 'cit_combined',
  abstractText:
    'Applying for a scholarship in Karnataka or across India means checking the right portal at the right time. Information about eligibility, family income limits, deadlines, and required papers is scattered across separate websites such as the Karnataka State Scholarship Portal (SSP), the National Scholarship Portal (NSP), Seva Sindhu, and the Labour Welfare Boards. As a result, many deserving students miss deadlines or apply with incomplete documents.\n\nSchemeMatch is a free, privacy-first web application built to solve this everyday problem. Without creating an account or uploading any personal files, a student selects nine simple details—education level, social category, family income band, gender, hostel status, state domicile, previous marks, disability status, and parent occupation. The application immediately shows matching schemes from 20 verified Academic Year 2026–27 government programmes, along with clear reasons why each scheme matches or does not match.\n\nThe app works in both English and Kannada (ಕನ್ನಡ) so parents and students can read every guide comfortably. It highlights urgent deadlines, shows NSP One-Time Registration and scheme-stacking tips, tracks 14 common verification documents in a browser-saved checklist, and produces a printable summary sheet ready for college verification.\n\nAll 20 automated quality checks pass, and the layout has been tested on both desktop and mobile screens. The project mainly supports UN Sustainable Development Goal 4 (Quality Education) by making financial aid easier to discover and understand.',
};

export interface ReportSectionRef {
  id: string;
  label: string;
  pageGroup: 'front' | 'body';
  pageLabel: string;
  requiresAppendices?: boolean;
}

export const REPORT_JUMP_LINKS: ReportSectionRef[] = [
  { id: 'rpt-cover', label: 'Cover', pageGroup: 'front', pageLabel: 'Cover' },
  { id: 'rpt-certificate', label: 'Certificate', pageGroup: 'front', pageLabel: 'Cert.' },
  { id: 'rpt-declaration', label: 'Declaration', pageGroup: 'front', pageLabel: 'Decl.' },
  { id: 'rpt-acknowledgement', label: 'Ack.', pageGroup: 'front', pageLabel: 'Ack.' },
  { id: 'rpt-abstract', label: 'Abstract', pageGroup: 'front', pageLabel: 'i' },
  { id: 'rpt-contents', label: 'Contents', pageGroup: 'front', pageLabel: 'ii–iii' },
  { id: 'rpt-lof', label: 'Figures', pageGroup: 'front', pageLabel: 'iv' },
  { id: 'rpt-lot', label: 'Tables', pageGroup: 'front', pageLabel: 'v' },
  { id: 'rpt-ch1', label: 'Ch 1', pageGroup: 'body', pageLabel: '1–3' },
  { id: 'rpt-ch2', label: 'Ch 2', pageGroup: 'body', pageLabel: '4–7' },
  { id: 'rpt-ch3', label: 'Ch 3', pageGroup: 'body', pageLabel: '8–12' },
  { id: 'rpt-ch4', label: 'Ch 4', pageGroup: 'body', pageLabel: '13–17' },
  { id: 'rpt-ch5', label: 'Ch 5', pageGroup: 'body', pageLabel: '18–21' },
  { id: 'rpt-ch6', label: 'Ch 6', pageGroup: 'body', pageLabel: '22' },
  { id: 'rpt-refs', label: 'References', pageGroup: 'body', pageLabel: '23–24' },
  { id: 'rpt-app-a', label: 'Appendix A', pageGroup: 'body', pageLabel: '25–26', requiresAppendices: true },
  { id: 'rpt-app-b', label: 'Appendix B', pageGroup: 'body', pageLabel: '27', requiresAppendices: true },
];

export interface ReportReference {
  num: number;
  text: string;
  url?: string;
}

export const REPORT_REFERENCES: ReportReference[] = [
  {
    num: 1,
    text: 'Government of Karnataka, Department of Social Welfare & Backward Classes Welfare. State Scholarship Portal (SSP) — Post-Matric Scholarships AY 2026–27.',
    url: 'https://ssp.postmatric.karnataka.gov.in/',
  },
  {
    num: 2,
    text: 'Ministry of Electronics and Information Technology (MeitY), Government of India. National Scholarship Portal (NSP) — One-Time Registration (OTR) & AY 2026–27 Guidelines.',
    url: 'https://scholarships.gov.in/',
  },
  {
    num: 3,
    text: 'All India Council for Technical Education (AICTE). Pragati, Saksham, and Swanath Scholarship Schemes — Official Guidelines & Annual Schedule AY 2026–27.',
    url: 'https://www.aicte-india.org/',
  },
  {
    num: 4,
    text: 'Government of Karnataka. Seva Sindhu Guarantee Schemes Portal (Gruha Lakshmi, Yuva Nidhi & Citizen Welfare Services).',
    url: 'https://sevasindhugs.karnataka.gov.in/',
  },
  {
    num: 5,
    text: 'Karnataka Labour Welfare Board (KLWB). Educational Assistance Portal for Children of Organized Sector Workers.',
    url: 'https://klwbapps.karnataka.gov.in/',
  },
  {
    num: 6,
    text: 'Revenue Department, Government of Karnataka. NadaKacheri (Atalji Janasnehi Kendra) — 15-Digit RD Caste & Income Verification.',
    url: 'https://nadakacheri.karnataka.gov.in/',
  },
  {
    num: 7,
    text: 'Centre for e-Governance, Government of Karnataka. Kutumba Social Protection Family ID Registry & Verification Framework.',
    url: 'https://kutumba.karnataka.gov.in/',
  },
  {
    num: 8,
    text: 'Department of Collegiate and Technical Education (DTE), Government of Karnataka. SSP Post-Matric Fee Reimbursement Notifications AY 2026–27.',
    url: 'https://ssp.postmatric.karnataka.gov.in/',
  },
  {
    num: 9,
    text: 'Directorate of Minorities, Government of Karnataka. Post-Matric & Merit-cum-Means Minority Scholarship Schedule AY 2026–27.',
    url: 'https://dom.karnataka.gov.in/',
  },
  {
    num: 10,
    text: 'Karnataka Building and Other Construction Workers Welfare Board (KBOCWWB). Educational Assistance Scheme Guidelines for Registered Families.',
    url: 'https://kbocwwb.karnataka.gov.in/',
  },
  {
    num: 11,
    text: 'Unique Identification Authority of India (UIDAI). MyAadhaar & NPCI Aadhaar-Bank Account Seeding Mapper for Direct Benefit Transfer (DBT).',
    url: 'https://myaadhaar.uidai.gov.in/',
  },
  {
    num: 12,
    text: 'Department of Empowerment of Persons with Disabilities (DEPwD), Government of India. Unique Disability ID (UDID) Portal & Standards.',
    url: 'https://www.swavlambancard.gov.in/',
  },
  {
    num: 13,
    text: 'United Nations Department of Economic and Social Affairs. Sustainable Development Goal 4: Ensure Inclusive and Equitable Quality Education.',
    url: 'https://sdgs.un.org/goals/goal4',
  },
  {
    num: 14,
    text: 'World Wide Web Consortium (W3C). Web Content Accessibility Guidelines (WCAG) 2.2 — Contrast, Keyboard Navigation, and Multilingual Semantics.',
    url: 'https://www.w3.org/TR/WCAG22/',
  },
  {
    num: 15,
    text: 'World Wide Web Consortium (W3C). CSS Paged Media Module Level 3 — @page Rules and Print Layout Specifications.',
    url: 'https://www.w3.org/TR/css-page-3/',
  },
  {
    num: 16,
    text: 'React Team & Meta Open Source. React 19 Documentation — Declarative UI & Client-Side State Architecture.',
    url: 'https://react.dev/',
  },
  {
    num: 17,
    text: 'Microsoft Corporation. TypeScript Handbook — Strict Structural Typing and Discriminated Unions for Web Applications.',
    url: 'https://www.typescriptlang.org/docs/',
  },
  {
    num: 18,
    text: 'Google Fonts. Noto Sans Kannada Open Font Family — Indic Script Legibility for Digital Interfaces.',
    url: 'https://fonts.google.com/noto/specimen/Noto+Sans+Kannada',
  },
  {
    num: 19,
    text: 'Tailwind Labs. Tailwind CSS v4 Documentation — Utility-First Design Tokens and Responsive Grid Systems.',
    url: 'https://tailwindcss.com/docs',
  },
  {
    num: 20,
    text: 'National Digital Governance Report & India Stack Ecosystem. Principles of Privacy-by-Design in Public Welfare Delivery Systems.',
    url: 'https://www.digitalindia.gov.in/',
  },
];

export const LITERATURE_SYSTEMS_ROWS = [
  [
    'Karnataka SSP',
    'State Scholarship Portal',
    'e-KYC, Kutumba linking, college e-Attestation',
    'Department-wise split deadlines; no NSP/Seva view',
    '[1], [8], [9]',
  ],
  [
    'Central NSP',
    'National Portal (MeitY)',
    'Mandatory 14-digit OTR & national verification',
    'Omits Karnataka Vidyasiri & labour welfare schemes',
    '[2], [3]',
  ],
  [
    'Seva Sindhu',
    'Karnataka Guarantee Portal',
    'Citizen delivery for state welfare guarantees',
    'Separate sub-URLs confuse first-time students',
    '[4]',
  ],
  [
    'KLWB / KBOCWWB',
    'Labour Welfare Portals',
    'Targeted aid for registered workers’ children',
    'Low discovery among eligible engineering/diploma youth',
    '[5], [10]',
  ],
  [
    'NadaKacheri & Kutumba',
    'Verification Registries',
    '15-digit RD certificates & family ID database',
    'No eligibility checker linking documents to schemes',
    '[6], [7]',
  ],
] as const;

export const LITERATURE_COMPARISON_ROWS = [
  [
    'Individual State Portals (SSP)',
    'Official e-KYC, Kutumba linking, college e-Attestation & DBT tracking',
    'Fragmented department deadlines; no cross-portal check against NSP/Seva Sindhu',
    'Aggregates SSP, NSP, and Seva Sindhu rules side-by-side with extension notices',
    '[1], [7]',
  ],
  [
    'National Portal (NSP)',
    'Central schemes, Aadhaar-based 14-digit OTR & national verification workflow',
    'Does not display Karnataka-specific Vidyasiri, DTE, or state board aid rules',
    'Integrates mandatory OTR tips and AY 2026–27 merit + welfare stacking notes',
    '[2], [3]',
  ],
  [
    'Seva Sindhu Citizen Portals',
    'Unified delivery for welfare guarantees and labour board assistance',
    'Separate sub-portals (sevasindhugs, klwbapps) confuse first-time applicants',
    'Maps exact official application URLs for Gruha Lakshmi, Yuva Nidhi & KLWB',
    '[4], [5]',
  ],
  [
    'Informal PDF Circulars / Videos',
    'Quick announcement summaries of newly released date extensions',
    'Unstructured, English-heavy, outdated quickly, prone to misinformation',
    'Provides structured EN/KN bilingual UI with transparent rule checks & print view',
    '[6], [14]',
  ],
  [
    'Proposed System (SchemeMatch)',
    'Deterministic 9-attribute client-side rule engine covering 20 verified schemes',
    'Indicative matching only; requires official portal submission for final sanction',
    'Zero-login, privacy-first, bilingual, deadline-aware & document-checklist synced',
    'This work',
  ],
] as const;

export const STUDENT_PROFILE_SCHEMA_ROWS = [
  ['Education Level', 'Choice (5 options)', 'Pre-Matric, PUC, Diploma, UG, PG', 'Matches current stage of study'],
  ['Social Category', 'Choice (5 options)', 'SC, ST, OBC, Minority, General', 'Matches reservation group'],
  ['Family Income Band', 'Range (5 bands)', 'Below ₹1L up to Above ₹8L per year', 'Checks income eligibility limit'],
  ['Gender', 'Choice (3 options)', 'Male, Female, Other', 'Shows girl-student specific aid'],
  ['Stay Type', 'Choice (2 options)', 'Day Scholar, Hosteller', 'Applies hostel stipend & Vidyasiri rule'],
  ['Home State (Domicile)', 'Choice (2 options)', 'Karnataka, Other State', 'Separates state and central schemes'],
  ['Previous Marks', 'Range (4 bands)', 'Any, Below 60%, 60–79%, 80%+', 'Checks minimum merit requirement'],
  ['Disability (PwD)', 'Yes / No', 'Yes (40% or above with UDID) / No', 'Shows Saksham & disability schemes'],
  ['Parent Occupation', 'Choice (3 options)', 'General, Construction, Labour', 'Shows worker welfare board grants'],
] as const;

export const TEST_SUITE_ROWS = [
  ['Scheme Matching Checks', '10', 'All 20 schemes, ₹2.5L/₹8L limits, 3 sample students, disability & labour guards, urgency order, filters, share link & checklist', '10 / 10 Pass'],
  ['Guides & Links Checks', '5', 'AY 2026–27 SSP deadlines & closed notice, team details, official portal links, contact form validation & page routing', '5 / 5 Pass'],
  ['Report Format Checks', '5', 'Student names, I/We wording, live chart totals, Classic 36p + CITech Part A/B/Combined pages & A–Z abbreviations', '5 / 5 Pass'],
] as const;

export const BROWSER_QA_ROWS = [
  ['Desktop (1440 × 900)', 'No horizontal clipping', '0 errors / 0 warnings', 'All A4 report sheets verified cleanly'],
  ['Mobile (390 × 844)', 'No horizontal clipping', '0 errors / 0 warnings', 'Compact menu and fit zoom verified'],
  ['English / Kannada Toggle', 'Full bilingual switch', 'Fonts loaded cleanly', 'Kannada script renders clearly'],
  ['Print & PDF Export', 'Full A4 page borders', 'Clean page separation', 'Separate from short checker summary'],
] as const;

export const SOFTWARE_REQUIREMENTS = [
  ['Operating System', 'Windows 10/11, macOS, or Linux (Desktop & Mobile Browsers)'],
  ['Programming Language', 'TypeScript 5.x / Modern ECMAScript (ES2022+)'],
  ['Frontend Framework', 'React 19 with Vite 8 Build Toolchain'],
  ['Styling System', 'Tailwind CSS v4 with Print (@media print) A4 Stylesheet'],
  ['Typography & Scripts', 'Hanken Grotesk, Inter, Noto Sans Kannada, Times New Roman'],
  ['Iconography', 'Lucide React Vector Icons'],
  ['State Persistence', 'Browser localStorage & URL Query Parameter Serialization'],
  ['Testing Framework', 'Node.js Built-in Test Runner (node:test) & Playwright CLI'],
  ['Target Runtime', '100% Client-Side SPA (Zero Backend / Zero Database Server)'],
] as const;

export const HARDWARE_REQUIREMENTS = [
  ['Processor', 'Dual-Core 1.6 GHz or higher (Intel Core i3 / ARM Mobile SoC)'],
  ['RAM', '2 GB minimum (4 GB+ recommended for modern browsers)'],
  ['Storage', 'Zero server disk; < 50 KB browser localStorage footprint'],
  ['Network', 'Initial load only; matching engine runs 100% offline/client-side'],
  ['Display', '390 × 844 (Mobile) to 1440 × 900+ (Desktop) & A4 Print Output'],
] as const;

export const PORTAL_COMPARISON_ROWS = [
  ['Unified SSP + NSP + Seva Sindhu View', 'No', 'No', 'No', 'Yes'],
  ['English & Kannada (ಕನ್ನಡ) Switch', 'Partial', 'Partial', 'Partial', 'Full'],
  ['Rule-by-Rule Match / Mismatch Reasons', 'No', 'No', 'No', 'Yes'],
  ['Zero-Login / Zero Personal Data Upload', 'No', 'No', 'No', 'Yes'],
  ['Synced Document Readiness Checklist', 'No', 'No', 'No', 'Yes'],
  ['Active vs Phase-1 Closed Deadline Sort', 'No', 'No', 'No', 'Yes'],
  ['Shareable Profile URL & Print Report', 'No', 'No', 'No', 'Yes'],
  ['Built-in Academic Report PDF Export', 'No', 'No', 'No', 'Yes'],
] as const;

export interface AbbreviationRow {
  abbr: string;
  fullForm: string;
}

/** Strictly ordered A–Z per CITech 1BCP308 Part A (Page X) instructions. */
export const REPORT_ABBREVIATIONS: AbbreviationRow[] = [
  { abbr: 'AICTE', fullForm: 'All India Council for Technical Education' },
  { abbr: 'AY', fullForm: 'Academic Year' },
  { abbr: 'BPL', fullForm: 'Below Poverty Line' },
  { abbr: 'CITech', fullForm: 'Cambridge Institute of Technology' },
  { abbr: 'CSE', fullForm: 'Computer Science and Engineering' },
  { abbr: 'CSS', fullForm: 'Cascading Style Sheets' },
  { abbr: 'DBT', fullForm: 'Direct Benefit Transfer' },
  { abbr: 'DEPwD', fullForm: 'Department of Empowerment of Persons with Disabilities' },
  { abbr: 'DOM', fullForm: 'Document Object Model' },
  { abbr: 'DTE', fullForm: 'Department of Technical Education' },
  { abbr: 'EBC', fullForm: 'Economically Backward Class' },
  { abbr: 'EN / KN', fullForm: 'English / Kannada' },
  { abbr: 'GoI', fullForm: 'Government of India' },
  { abbr: 'GoK', fullForm: 'Government of Karnataka' },
  { abbr: 'HTML', fullForm: 'HyperText Markup Language' },
  { abbr: 'IEEE', fullForm: 'Institute of Electrical and Electronics Engineers' },
  { abbr: 'INR', fullForm: 'Indian Rupee' },
  { abbr: 'KBOCWWB', fullForm: 'Karnataka Building and Other Construction Workers Welfare Board' },
  { abbr: 'KLWB', fullForm: 'Karnataka Labour Welfare Board' },
  { abbr: 'MeitY', fullForm: 'Ministry of Electronics and Information Technology' },
  { abbr: 'NPCI', fullForm: 'National Payments Corporation of India' },
  { abbr: 'NSP', fullForm: 'National Scholarship Portal' },
  { abbr: 'OBC', fullForm: 'Other Backward Classes' },
  { abbr: 'OTR', fullForm: 'One-Time Registration' },
  { abbr: 'PDF', fullForm: 'Portable Document Format' },
  { abbr: 'PUC', fullForm: 'Pre-University Course' },
  { abbr: 'PwD', fullForm: 'Persons with Disabilities' },
  { abbr: 'RD', fullForm: 'Revenue Department (Certificate Number)' },
  { abbr: 'SC', fullForm: 'Scheduled Caste' },
  { abbr: 'SDG', fullForm: 'Sustainable Development Goal' },
  { abbr: 'SPA', fullForm: 'Single-Page Application' },
  { abbr: 'SSP', fullForm: 'State Scholarship Portal (Karnataka)' },
  { abbr: 'ST', fullForm: 'Scheduled Tribe' },
  { abbr: 'SVG', fullForm: 'Scalable Vector Graphics' },
  { abbr: 'UDID', fullForm: 'Unique Disability Identity Card' },
  { abbr: 'UIDAI', fullForm: 'Unique Identification Authority of India' },
  { abbr: 'URL', fullForm: 'Uniform Resource Locator' },
  { abbr: 'USN', fullForm: 'University Seat Number' },
  { abbr: 'VTU', fullForm: 'Visvesvaraya Technological University' },
  { abbr: 'WCAG', fullForm: 'Web Content Accessibility Guidelines' },
];

export interface SdgMappingRow {
  sdgNo: string;
  goal: string;
  relevance: string;
}

export const SDG_MAPPING_ROWS: SdgMappingRow[] = [
  {
    sdgNo: 'SDG 1',
    goal: 'No Poverty',
    relevance:
      'Reduces financial attrition among low-income families by surfacing state and central fee reimbursements, labour welfare grants, and DBT-linked stipends before department deadlines close.',
  },
  {
    sdgNo: 'SDG 4',
    goal: 'Quality Education',
    relevance:
      'Primary project goal: improves equitable access to Pre-Matric, PUC, Diploma, UG, and PG scholarships across Karnataka SSP, NSP, and Seva Sindhu through deterministic matching and EN/KN guidance.',
  },
  {
    sdgNo: 'SDG 9',
    goal: 'Industry, Innovation and Infrastructure',
    relevance:
      'Delivers resilient, zero-backend civic digital infrastructure that runs fully client-side with minimal bandwidth, URL query serialization, and printable A4 readiness checklists.',
  },
  {
    sdgNo: 'SDG 10',
    goal: 'Reduced Inequalities',
    relevance:
      'Bridges language and digital literacy barriers for SC, ST, OBC, Minority, female, hosteller, construction/labour worker wards, and PwD (≥ 40% UDID) students through Kannada (ಕನ್ನಡ) parity.',
  },
  {
    sdgNo: 'SDG 16',
    goal: 'Peace, Justice and Strong Institutions',
    relevance:
      'Promotes transparent public welfare discovery by explaining every inclusion/exclusion rule against official .gov.in notifications without logins, telemetry, or personal data collection.',
  },
];

export const PROJECT_TIMELINE_ROWS = [
  ['Phase 1 (Weeks 1–2)', 'Community Problem Identification & Baseline Study', 'Review SSP, NSP, Seva Sindhu, KLWB & KBOCWWB circulars for AY 2026–27; define scope and objectives.'],
  ['Phase 2 (Weeks 3–4)', 'Requirements & Eligibility Rules Design', 'Organize 9 student choices, 20 verified schemes, and 14 common verification documents.'],
  ['Phase 3 (Weeks 5–7)', 'Matching Logic & Bilingual Interface Build', 'Build clear eligibility checks, urgent deadline sorting, browser-saved checklist, and EN/KN screens.'],
  ['Phase 4 (Weeks 8–9)', 'Academic Guides, Info Pages & Print Summary', 'Add Academic Guides (2026–27), legal/info pages, printable summary, and CITech A4 PDF export.'],
  ['Phase 5 (Weeks 10–11)', 'Quality Checks & Mobile Browser Testing', 'Run 20 automated quality checks, desktop and mobile layout checks, Kannada text check, and print preview.'],
  ['Phase 6 (Week 12)', 'Final Report & Community Demonstration', 'Compile final CITech 1BCP308 report (Part A + Part B), verify official links, and prepare viva presentation.'],
] as const;

