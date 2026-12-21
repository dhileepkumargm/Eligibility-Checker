import type { AppView, Language } from '../types/scheme';

export interface DeadlineScheduleItem {
  id: string;
  department: string;
  scope: string;
  deadlineDate: string;
  status: 'active' | 'closed';
  portalUrl: string;
  note?: string;
}

export interface NspUpdateItem {
  code: string;
  title: string;
  summary: string;
  actionTip: string;
}

export interface QuickChecklistItem {
  docId: string;
  title: string;
  description: string;
  verifyLabel: string;
  verifyUrl: string;
}

export interface TeamMember {
  code: string;
  name: string;
  role: string;
}

export interface OfficialPortalLink {
  id: string;
  title: string;
  domain: string;
  url: string;
  description: string;
}

export interface PageTranslations {
  navTabs: {
    checker: string;
    guides: string;
    report: string;
  };
  backToChecker: string;
  footer: {
    brandDescription: string;
    projectBadge: string;
    colNavigation: string;
    colPortals: string;
    colLegal: string;
    links: Record<Exclude<AppView, 'checker'>, string> & { checker: string };
    bottomBarLeft: string;
    bottomBarRight: string;
  };
  guides: {
    eyebrow: string;
    title: string;
    subtitle: string;
    openCheckerCta: string;
    sspSectionTitle: string;
    sspSectionSubtitle: string;
    sspTableHeaders: {
      department: string;
      status: string;
      deadline: string;
    };
    statusLabels: {
      active: string;
      closed: string;
    };
    sspDeadlines: DeadlineScheduleItem[];
    closedAlertTitle: string;
    closedAlertBody: string;
    closedAlertPortalBtn: string;
    nspSectionTitle: string;
    nspSectionSubtitle: string;
    nspUpdates: NspUpdateItem[];
    checklistSectionTitle: string;
    checklistSectionSubtitle: string;
    checklistProgressSuffix: string;
    checklistSavedHint: string;
    quickChecklist: QuickChecklistItem[];
  };
  about: {
    eyebrow: string;
    title: string;
    subtitle: string;
    courseCardTitle: string;
    courseCodeLabel: string;
    courseCodeValue: string;
    sdgLabel: string;
    sdgValue: string;
    institutionLabel: string;
    institutionValue: string;
    missionHeading: string;
    missionBody: string;
    pillars: Array<{ code: string; title: string; description: string }>;
    teamHeading: string;
    teamSubtitle: string;
    teamMembers: TeamMember[];
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    formTitle: string;
    formSubtitle: string;
    fields: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      topicLabel: string;
      schemeLabel: string;
      schemePlaceholder: string;
      detailsLabel: string;
      detailsPlaceholder: string;
    };
    topics: Array<{ value: string; label: string }>;
    submitBtn: string;
    submitAnotherBtn: string;
    confirmationTitle: string;
    confirmationBody: string;
    confirmationRefLabel: string;
    portalsTitle: string;
    portalsSubtitle: string;
    officialPortals: OfficialPortalLink[];
  };
  disclaimer: {
    eyebrow: string;
    title: string;
    subtitle: string;
    highlightTitle: string;
    highlightBody: string;
    cards: Array<{ code: string; title: string; body: string }>;
  };
  privacy: {
    eyebrow: string;
    title: string;
    subtitle: string;
    highlightTitle: string;
    highlightBody: string;
    storageTitle: string;
    storageSubtitle: string;
    storageItems: Array<{ keyName: string; purpose: string }>;
    clearStorageBtn: string;
    clearedMessage: string;
  };
  terms: {
    eyebrow: string;
    title: string;
    subtitle: string;
    points: Array<{ number: string; title: string; body: string }>;
  };
  validation: {
    nameRequired: string;
    invalidEmail: string;
    detailsTooShort: string;
  };
}

export const PAGE_TRANSLATIONS: Record<Language, PageTranslations> = {
  en: {
    navTabs: {
      checker: 'Eligibility Checker',
      guides: 'Latest Academic Guides',
      report: 'Report Template',
    },
    backToChecker: 'Back to Checker',
    footer: {
      brandDescription:
        'A student-built scholarship and welfare rule checker for Karnataka SSP, Seva Sindhu, and Central NSP schemes (Academic Year 2026–27).',
      projectBadge: '1BCP308 · UN SDG 4 · Cambridge Institute of Technology, Bengaluru',
      colNavigation: 'Explore',
      colPortals: 'Official Portals',
      colLegal: 'Governance & Info',
      links: {
        checker: 'Eligibility Checker',
        guides: 'Latest Academic Guides',
        report: 'Project Report PDF',
        about: 'About Us',
        contact: 'Contact Us',
        disclaimer: 'Disclaimer',
        privacy: 'Privacy Policy',
        terms: 'Terms & Conditions',
      },
      bottomBarLeft: 'SchemeMatch · Student Community Initiative (AY 2026–27)',
      bottomBarRight: 'Not affiliated with Govt of Karnataka or Govt of India.',
    },
    guides: {
      eyebrow: 'Academic Year 2026–27 · Verified Updates & Deadlines',
      title: 'Latest Academic Guides',
      subtitle:
        'Active Karnataka SSP post-matric timelines, National Scholarship Portal (NSP) 2026–27 registration rules, and your mandatory pre-submission document checklist.',
      openCheckerCta: 'Match My Eligibility',
      sspSectionTitle: 'Karnataka SSP 2026–27 Active Post-Matric Deadlines',
      sspSectionSubtitle:
        'Department-wise submission schedules on ssp.postmatric.karnataka.gov.in for Academic Year 2026–27.',
      sspTableHeaders: {
        department: 'Department / Welfare Board',
        status: 'Portal Status',
        deadline: 'Last Date',
      },
      statusLabels: {
        active: 'Active',
        closed: 'Closed (Check Extensions)',
      },
      sspDeadlines: [
        {
          id: 'ssp-minority-2026',
          department: 'Minority Welfare Department',
          scope: 'Post-Matric Scholarship & Fee Reimbursement (Muslim, Christian, Jain, Buddhist, Sikh, Parsi)',
          deadlineDate: 'Dec 30, 2026',
          status: 'active',
          portalUrl: 'https://ssp.postmatric.karnataka.gov.in/',
        },
        {
          id: 'ssp-tribal-dte-collegiate-brahmin-2026',
          department: 'Tribal Welfare (ST), Technical Education (DTE), Collegiate Education & Brahmin Board',
          scope: 'ST Post-Matric, Engineering/Diploma DTE, Higher Education & KSBDB schemes',
          deadlineDate: 'Dec 31, 2026',
          status: 'active',
          portalUrl: 'https://ssp.postmatric.karnataka.gov.in/',
        },
        {
          id: 'ssp-sc-aryavysya-2027',
          department: 'Social Welfare Department (SC) & Arya Vysya Development Corp (KACDC)',
          scope: 'Scheduled Caste Post-Matric Scholarship & Arya Vysya Education Assistance',
          deadlineDate: 'Jan 31, 2027',
          status: 'active',
          portalUrl: 'https://ssp.postmatric.karnataka.gov.in/',
        },
        {
          id: 'ssp-bcwd-pwd-closed',
          department: 'Backward Classes Welfare (OBC) & Disability Welfare (PwD)',
          scope: 'Original AY 2026–27 Phase-1 deadline passed; verify portal notices for date extensions',
          deadlineDate: 'Nov 30, 2026',
          status: 'closed',
          portalUrl: 'https://ssp.postmatric.karnataka.gov.in/',
        },
      ],
      closedAlertTitle: 'Notice for Backward Classes Welfare & Disability Welfare Applicants',
      closedAlertBody:
        'Backward Classes Welfare and Disability Welfare closed on Nov 30, 2026. Departments periodically announce date extensions on the Karnataka SSP homepage—check the official portal directly before assuming closure.',
      closedAlertPortalBtn: 'Check SSP Portal Notices',
      nspSectionTitle: 'NSP 2026–27 Key Updates',
      nspSectionSubtitle:
        'Important central registration and scheme-combination policy updates on scholarships.gov.in.',
      nspUpdates: [
        {
          code: '01',
          title: 'Mandatory Aadhaar-Based One-Time Registration (NSP OTR)',
          summary:
            'Every fresh and renewal applicant must generate a permanent 14-digit OTR via the official NSP OTR mobile app using Aadhaar face authentication (or e-KYC for minors) before applying on NSP or linking OBC SSP profiles.',
          actionTip: 'Install the official NSP OTR app from scholarships.gov.in and keep your Aadhaar-linked mobile number active.',
        },
        {
          code: '02',
          title: 'AY 2026–27 Rule: One Merit-Based + Welfare-Based Schemes Allowed',
          summary:
            'Under the updated AY 2026–27 framework, eligible students may apply for one merit-based scholarship alongside one or more non-overlapping welfare-based schemes (such as hostel/food support like Vidyasiri or family entitlements), provided no two schemes duplicate the same tuition/post-matric maintenance benefit.',
          actionTip: 'Use the Stacking Rule notes inside SchemeMatch cards to avoid duplicate maintenance claims.',
        },
      ],
      checklistSectionTitle: 'Quick Checklist Guide',
      checklistSectionSubtitle:
        'Verify these 4 foundational records before submitting any SSP or NSP application. Checkmarks sync automatically with your Eligibility Checker checklist.',
      checklistProgressSuffix: 'core records ready',
      checklistSavedHint: 'Saved automatically in your browser',
      quickChecklist: [
        {
          docId: 'rd_caste_income',
          title: '15-Digit RD Caste & Income Certificate',
          description:
            'Obtain an updated NadaKacheri RD certificate with your exact student name matching SSLC marks cards. Verify income validity before SSP auto-fetch.',
          verifyLabel: 'Verify on NadaKacheri',
          verifyUrl: 'https://nadakacheri.karnataka.gov.in/',
        },
        {
          docId: 'kutumba_id',
          title: 'Karnataka Kutumba Family ID',
          description:
            'Required for Karnataka SSP and Seva Sindhu family linkage. Confirm all household members and Aadhaar links are updated on the Kutumba portal.',
          verifyLabel: 'Open Kutumba Portal',
          verifyUrl: 'https://kutumba.karnataka.gov.in/',
        },
        {
          docId: 'college_bonafide',
          title: 'College e-Attestation',
          description:
            'After submitting SSP online, submit fee receipts and bonafide verification to your college nodal officer so institutional e-Attestation is approved on time.',
          verifyLabel: 'SSP e-Attestation Portal',
          verifyUrl: 'https://ssp.postmatric.karnataka.gov.in/',
        },
        {
          docId: 'bank_npci',
          title: 'NPCI Aadhaar-Bank Seeding Check',
          description:
            'Direct Benefit Transfer (DBT) credits strictly to your NPCI Aadhaar-mapped primary bank account—not merely e-KYC linked accounts.',
          verifyLabel: 'Check on MyAadhaar',
          verifyUrl: 'https://myaadhaar.uidai.gov.in/',
        },
      ],
    },
    about: {
      eyebrow: 'About SchemeMatch · Community Project 1BCP308',
      title: 'Helping students navigate Karnataka & Central scholarship rules clearly.',
      subtitle:
        'SchemeMatch compiles official circulars from Karnataka SSP, Seva Sindhu, and National Scholarship Portal (NSP) into structured, bilingual eligibility checks.',
      courseCardTitle: 'Academic Project Context',
      courseCodeLabel: 'Course Code',
      courseCodeValue: '1BCP308 · 3rd Semester CSE Community Project',
      sdgLabel: 'Global Goal',
      sdgValue: 'UN SDG 4 — Quality Education',
      institutionLabel: 'Institution',
      institutionValue: 'Cambridge Institute of Technology, Bengaluru',
      missionHeading: 'Why We Built SchemeMatch',
      missionBody:
        'Thousands of eligible students miss vital financial assistance every academic year due to scattered portal deadlines, complex income limits, confusion over NSP OTR linking, and last-minute NPCI or RD certificate rejections. SchemeMatch solves this with a zero-login, bilingual English & Kannada tool that runs entirely in the student’s browser.',
      pillars: [
        {
          code: '01',
          title: 'Transparent Rule Evaluation',
          description:
            'Every card explains exactly why you qualify—or which specific income, marks, or domicile rule excluded a scheme.',
        },
        {
          code: '02',
          title: 'Bilingual Access (English & ಕನ್ನಡ)',
          description:
            'Students and parents across urban and rural Karnataka can inspect eligibility criteria and document steps in either language.',
        },
        {
          code: '03',
          title: 'Privacy-First Local Architecture',
          description:
            'Zero account creation, zero server tracking, and instant browser-saved document readiness checklists.',
        },
      ],
      teamHeading: 'Project Team (Cambridge Institute of Technology, Bengaluru)',
      teamSubtitle: '3rd Semester Computer Science & Engineering · Community Project 1BCP308',
      teamMembers: [
        {
          code: 'DIP02',
          name: 'Adarsh Yalagoud',
          role: 'Team Member · Scheme Research & Rules Architecture',
        },
        {
          code: 'DIP05',
          name: 'Charan A',
          role: 'Team Member · Eligibility Logic & Bilingual Localization',
        },
        {
          code: 'DIP07',
          name: 'Dhileep Kumar GM',
          role: 'Team Member · Frontend Systems & Accessibility',
        },
      ],
    },
    contact: {
      eyebrow: 'Feedback & Scheme Updates',
      title: 'Contact Us & Report Outdated Scheme',
      subtitle:
        'Spotted an extended Karnataka SSP deadline, updated income cap, or broken official portal URL? Send feedback directly below or visit the official portals.',
      formTitle: 'Report Outdated Scheme / Feedback',
      formSubtitle:
        'This form validates client-side without collecting server tracking data and gives immediate submission confirmation.',
      fields: {
        nameLabel: 'Your Name',
        namePlaceholder: 'e.g., Rakshith K',
        emailLabel: 'Email (Optional)',
        emailPlaceholder: 'you@example.com',
        topicLabel: 'Feedback Category',
        schemeLabel: 'Scheme or Portal Name (Optional)',
        schemePlaceholder: 'e.g., Karnataka SSP OBC Post-Matric',
        detailsLabel: 'Details / Correction',
        detailsPlaceholder:
          'Share the updated deadline, circular reference, or feedback you noticed...',
      },
      topics: [
        { value: 'outdated_deadline', label: 'Outdated Deadline / Extension Notice' },
        { value: 'eligibility_rule', label: 'Eligibility Rule / Income Cap Correction' },
        { value: 'new_scheme', label: 'Suggest a Scholarship or Welfare Scheme' },
        { value: 'general_feedback', label: 'General Feedback / Bug Report' },
      ],
      submitBtn: 'Submit Feedback',
      submitAnotherBtn: 'Send Another Report',
      confirmationTitle: 'Feedback Recorded Locally — Thank You!',
      confirmationBody:
        'Your report has been logged for review by the SchemeMatch student team. Because SchemeMatch runs 100% client-side with zero backend servers, remember to verify urgent deadlines directly on the official government portals listed alongside.',
      confirmationRefLabel: 'Reference ID',
      portalsTitle: 'Official Government Portals',
      portalsSubtitle:
        'Always submit official applications and verify grievance tickets exclusively on government-hosted portals:',
      officialPortals: [
        {
          id: 'ssp',
          title: 'Karnataka State Scholarship Portal (SSP)',
          domain: 'ssp.postmatric.karnataka.gov.in',
          url: 'https://ssp.postmatric.karnataka.gov.in/',
          description: 'SC, ST, OBC, Minority, DTE, and Vidyasiri Post-Matric applications & e-Attestation.',
        },
        {
          id: 'nsp',
          title: 'National Scholarship Portal (NSP)',
          domain: 'scholarships.gov.in',
          url: 'https://scholarships.gov.in/',
          description: 'Central Sector, AICTE Pragati/Saksham/Swanath, PM-YASASVI & 14-digit OTR registration.',
        },
        {
          id: 'sevasindhu',
          title: 'Seva Sindhu Karnataka Portal',
          domain: 'sevasindhu.karnataka.gov.in',
          url: 'https://sevasindhu.karnataka.gov.in/',
          description: 'Gruha Lakshmi, Yuva Nidhi, Construction Workers (KBOCWWB) & Labour Welfare services.',
        },
      ],
    },
    disclaimer: {
      eyebrow: 'Legal Notice · Awareness Tool Disclosure',
      title: 'Disclaimer',
      subtitle:
        'Important notice regarding official affiliation, accuracy of 2026–27 circulars, and applicant responsibility.',
      highlightTitle: 'Non-Commercial, Student-Built Awareness Tool',
      highlightBody:
        'SchemeMatch is an independent, non-commercial educational awareness project created by students at Cambridge Institute of Technology, Bengaluru (1BCP308). It is NOT affiliated with, endorsed by, funded by, or officially connected to the Government of Karnataka, Government of India, Karnataka SSP, National Scholarship Portal (NSP), or Seva Sindhu.',
      cards: [
        {
          code: '01',
          title: 'Verify Criteria on Official Portals',
          body: 'Government departments frequently revise income ceilings, extend department-wise deadlines, and update institutional e-Attestation rules. Always cross-check final notifications on ssp.postmatric.karnataka.gov.in, scholarships.gov.in, or sevasindhu.karnataka.gov.in before applying.',
        },
        {
          code: '02',
          title: 'Indicative Matching Only',
          body: 'Matching results inside SchemeMatch are calculated strictly from the 9 profile fields you select and general public eligibility guidelines. Final verification happens only after government e-KYC, Kutumba verification, and college nodal attestation.',
        },
        {
          code: '03',
          title: 'Zero Fee or Intermediary Collection',
          body: 'SchemeMatch never charges fees, never collects Aadhaar/bank numbers, and never submits applications on your behalf. Beware of unauthorized agents claiming guaranteed approval.',
        },
      ],
    },
    privacy: {
      eyebrow: 'Client-Side Architecture',
      title: 'Privacy Policy',
      subtitle:
        'All profile matching and checklists run locally inside your browser without transmitting data.',
      highlightTitle: '100% Client-Side Processing · Zero Server Storage or Tracking',
      highlightBody:
        'SchemeMatch runs completely inside your web browser. We do not operate databases, user accounts, cookies, third-party analytics trackers, or external API telemetry. None of your income, category, caste, disability, or document choices ever leave your device.',
      storageTitle: 'What Saves Locally in Browser localStorage',
      storageSubtitle:
        'Only your convenience preferences and document readiness checkboxes stay on your device so refreshing the page does not erase your progress:',
      storageItems: [
        {
          keyName: 'schemematch_checked_docs_v1',
          purpose: 'Tracks which documents (Aadhaar, RD Certificate, Kutumba ID, etc.) you marked ready.',
        },
        {
          keyName: 'schemematch_saved_schemes_v1',
          purpose: 'Stores your shortlisted schemes and self-tracked application stages (Saved, Applied, Attested).',
        },
        {
          keyName: 'schemematch_lang_v1',
          purpose: 'Remembers your preferred interface language (English or Kannada).',
        },
      ],
      clearStorageBtn: 'Clear My Saved Browser Data',
      clearedMessage: 'Saved localStorage checklist and shortlist data cleared from this browser.',
    },
    terms: {
      eyebrow: 'Usage Guidelines',
      title: 'Terms & Conditions',
      subtitle:
        'Four concise terms governing the educational and informational use of SchemeMatch.',
      points: [
        {
          number: '01',
          title: 'Informational Use Only',
          body: 'SchemeMatch is provided strictly as a free public awareness and academic guidance utility for students and families; using this tool does not constitute a formal scholarship application or legal entitlement.',
        },
        {
          number: '02',
          title: 'Verify Final Dates & Rules on Official Portals',
          body: 'Users must independently confirm live closing dates, department extensions, income ceilings, and required documents directly on official government portals (SSP, NSP, and Seva Sindhu) prior to submission.',
        },
        {
          number: '03',
          title: 'No Guarantee of Sanction or Disbursement',
          body: 'An eligible match on SchemeMatch reflects published rule alignment only; final approval, institutional e-Attestation, merit ranking, budget availability, and DBT credit rest solely with the respective government departments.',
        },
        {
          number: '04',
          title: 'No Automated Scraping or Commercial Misuse',
          body: 'Content and bilingual summaries are compiled for non-commercial student assistance under UN SDG 4; users may freely share profile URLs and print summaries for personal or campus guidance without commercial resale.',
        },
      ],
    },
    validation: {
      nameRequired: 'Please enter your name before submitting feedback.',
      invalidEmail: 'Please enter a valid email address or leave the field blank.',
      detailsTooShort: 'Please include at least 10 characters describing the update or feedback.',
    },
  },
  kn: {
    navTabs: {
      checker: 'ಅರ್ಹತೆ ಪರಿಶೀಲನೆ',
      guides: 'ಇತ್ತೀಚಿನ ಶೈಕ್ಷಣಿಕ ಮಾರ್ಗದರ್ಶಿಗಳು',
      report: 'ವರದಿ ಟೆಂಪ್ಲೇಟ್',
    },
    backToChecker: 'ಪರಿಶೀಲಕಕ್ಕೆ ಹಿಂತಿರುಗಿ',
    footer: {
      brandDescription:
        '2026–27 ಶೈಕ್ಷಣಿಕ ವರ್ಷದ ಕರ್ನಾಟಕ ಮತ್ತು ಕೇಂದ್ರ ಸರ್ಕಾರದ ವಿದ್ಯಾರ್ಥಿವೇತನ ಹಾಗೂ ಕಲ್ಯಾಣ ಯೋಜನೆಗಳ ನಾಗರಿಕ ಅರ್ಹತಾ ಸಾಧನ.',
      projectBadge: '1BCP308 · UN SDG 4 · ಕೇಂಬ್ರಿಡ್ಜ್ ಇನ್‌ಸ್ಟಿಟ್ಯೂಟ್ ಆಫ್ ಟೆಕ್ನಾಲಜಿ, ಬೆಂಗಳೂರು',
      colNavigation: 'ವಿಭಾಗಗಳು',
      colPortals: 'ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗಳು',
      colLegal: 'ನಿಯಮಗಳು ಮತ್ತು ಮಾಹಿತಿ',
      links: {
        checker: 'ಅರ್ಹತೆ ಪರಿಶೀಲನೆ',
        guides: 'ಇತ್ತೀಚಿನ ಶೈಕ್ಷಣಿಕ ಮಾರ್ಗದರ್ಶಿಗಳು',
        report: 'ಯೋಜನಾ ವರದಿ PDF',
        about: 'ನಮ್ಮ ಬಗ್ಗೆ',
        contact: 'ಸಂಪರ್ಕಿಸಿ',
        disclaimer: 'ಹಕ್ಕುತ್ಯಾಗ (Disclaimer)',
        privacy: 'ಗೌಪ್ಯತಾ ನೀತಿ',
        terms: 'ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳು',
      },
      bottomBarLeft: 'ಸ್ಕೀಮ್ ಮ್ಯಾಚ್ · ವಿದ್ಯಾರ್ಥಿ ಸಮುದಾಯ ಯೋಜನೆ (2026–27)',
      bottomBarRight: 'ಕರ್ನಾಟಕ ಸರ್ಕಾರ ಅಥವಾ ಭಾರತ ಸರ್ಕಾರದೊಂದಿಗೆ ಸಂಯೋಜಿತವಾಗಿಲ್ಲ.',
    },
    guides: {
      eyebrow: 'ಶೈಕ್ಷಣಿಕ ವರ್ಷ 2026–27 · ಪರಿಶೀಲಿಸಿದ ನವೀಕರಣಗಳು ಮತ್ತು ಕೊನೆಯ ದಿನಾಂಕಗಳು',
      title: 'ಇತ್ತೀಚಿನ ಶೈಕ್ಷಣಿಕ ಮಾರ್ಗದರ್ಶಿಗಳು',
      subtitle:
        '2026–27ರ ಸಕ್ರಿಯ ಕರ್ನಾಟಕ SSP ಮೆಟ್ರಿಕ್ ನಂತರದ ಕೊನೆಯ ದಿನಾಂಕಗಳು, NSP ಪ್ರಮುಖ ನವೀಕರಣಗಳು ಮತ್ತು ಅರ್ಜಿ ಸಲ್ಲಿಕೆಗೆ ಅಗತ್ಯ ದಾಖಲೆಗಳ ತ್ವರಿತ ಪಟ್ಟಿ.',
      openCheckerCta: 'ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಿ',
      sspSectionTitle: 'ಕರ್ನಾಟಕ SSP 2026–27 ಸಕ್ರಿಯ ಮೆಟ್ರಿಕ್ ನಂತರದ ಕೊನೆಯ ದಿನಾಂಕಗಳು',
      sspSectionSubtitle:
        '2026–27 ಶೈಕ್ಷಣಿಕ ವರ್ಷಕ್ಕೆ ssp.postmatric.karnataka.gov.in ನಲ್ಲಿ ಇಲಾಖೆವಾರು ಅರ್ಜಿ ಸಲ್ಲಿಕೆ ದಿನಾಂಕಗಳು.',
      sspTableHeaders: {
        department: 'ಇಲಾಖೆ / ಅಭಿವೃದ್ಧಿ ಮಂಡಳಿ',
        status: 'ಪೋರ್ಟಲ್ ಸ್ಥಿತಿ',
        deadline: 'ಕೊನೆಯ ದಿನಾಂಕ',
      },
      statusLabels: {
        active: 'ಸಕ್ರಿಯ',
        closed: 'ಮುಕ್ತಾಯ (ವಿಸ್ತರಣೆ ಪರಿಶೀಲಿಸಿ)',
      },
      sspDeadlines: [
        {
          id: 'ssp-minority-2026',
          department: 'ಅಲ್ಪಸಂಖ್ಯಾತರ ಕಲ್ಯಾಣ ಇಲಾಖೆ',
          scope: 'ಮೆಟ್ರಿಕ್ ನಂತರದ ವಿದ್ಯಾರ್ಥಿವೇತನ ಮತ್ತು ಶುಲ್ಕ ಮರುಪಾವತಿ (ಮುಸ್ಲಿಂ, ಕ್ರಿಶ್ಚಿಯನ್, ಜೈನ, ಬೌದ್ಧ, ಸಿಖ್, ಪಾರ್ಸಿ)',
          deadlineDate: 'ಡಿಸೆಂಬರ್ 30, 2026',
          status: 'active',
          portalUrl: 'https://ssp.postmatric.karnataka.gov.in/',
        },
        {
          id: 'ssp-tribal-dte-collegiate-brahmin-2026',
          department: 'ಪರಿಶಿಷ್ಟ ಪಂಗಡ (ST), ತಾಂತ್ರಿಕ ಶಿಕ್ಷಣ (DTE), ಕಾಲೇಜು ಶಿಕ್ಷಣ ಮತ್ತು ಬ್ರಾಹ್ಮಣ ಮಂಡಳಿ',
          scope: 'ST ಮೆಟ್ರಿಕ್ ನಂತರದ, ಬಿ.ಇ./ಡಿಪ್ಲೊಮಾ DTE, ಉನ್ನತ ಶಿಕ್ಷಣ ಮತ್ತು KSBDB ಯೋಜನೆಗಳು',
          deadlineDate: 'ಡಿಸೆಂಬರ್ 31, 2026',
          status: 'active',
          portalUrl: 'https://ssp.postmatric.karnataka.gov.in/',
        },
        {
          id: 'ssp-sc-aryavysya-2027',
          department: 'ಸಮಾಜ ಕಲ್ಯಾಣ ಇಲಾಖೆ (SC) ಮತ್ತು ಆರ್ಯ ವೈಶ್ಯ ನಿಗಮ (KACDC)',
          scope: 'ಪರಿಶಿಷ್ಟ ಜಾತಿ (SC) ಮೆಟ್ರಿಕ್ ನಂತರದ ವಿದ್ಯಾರ್ಥಿವೇತನ ಮತ್ತು ಆರ್ಯ ವೈಶ್ಯ ಶೈಕ್ಷಣಿಕ ನೆರವು',
          deadlineDate: 'ಜನವರಿ 31, 2027',
          status: 'active',
          portalUrl: 'https://ssp.postmatric.karnataka.gov.in/',
        },
        {
          id: 'ssp-bcwd-pwd-closed',
          department: 'ಹಿಂದುಳಿದ ವರ್ಗಗಳ ಕಲ್ಯಾಣ (OBC) ಮತ್ತು ಅಂಗವಿಕಲರ ಕಲ್ಯಾಣ ಇಲಾಖೆ',
          scope: 'ನವೆಂಬರ್ 30, 2026 ರಂದು ಮುಕ್ತಾಯಗೊಂಡಿದೆ; ದಿನಾಂಕ ವಿಸ್ತರಣೆಗಾಗಿ ಅಧಿಕೃತ SSP ಪೋರ್ಟಲ್ ಪರಿಶೀಲಿಸಿ',
          deadlineDate: 'ನವೆಂಬರ್ 30, 2026',
          status: 'closed',
          portalUrl: 'https://ssp.postmatric.karnataka.gov.in/',
        },
      ],
      closedAlertTitle: 'ಹಿಂದುಳಿದ ವರ್ಗಗಳ ಮತ್ತು ಅಂಗವಿಕಲರ ಕಲ್ಯಾಣ ಇಲಾಖೆ ಅರ್ಜಿದಾರರಿಗೆ ಸೂಚನೆ',
      closedAlertBody:
        'ಹಿಂದುಳಿದ ವರ್ಗಗಳ ಕಲ್ಯಾಣ ಮತ್ತು ಅಂಗವಿಕಲರ ಕಲ್ಯಾಣ ಇಲಾಖೆಯ ಅರ್ಜಿಗಳು ನವೆಂಬರ್ 30, 2026 ರಂದು ಮುಕ್ತಾಯಗೊಂಡಿವೆ. ಸರ್ಕಾರವು ದಿನಾಂಕ ವಿಸ್ತರಣೆ ಪ್ರಕಟಿಸಬಹುದಾದ್ದರಿಂದ ಅಧಿಕೃತ SSP ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ನವೀಕರಣಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.',
      closedAlertPortalBtn: 'SSP ಪೋರ್ಟಲ್ ಪ್ರಕಟಣೆ ನೋಡಿ',
      nspSectionTitle: 'NSP 2026–27 ಪ್ರಮುಖ ನವೀಕರಣಗಳು',
      nspSectionSubtitle:
        'scholarships.gov.in ನಲ್ಲಿ ಕಡ್ಡಾಯ ನೋಂದಣಿ ಮತ್ತು ಯೋಜನೆ ಸಂಯೋಜನೆಯ ನಿಯಮಗಳು.',
      nspUpdates: [
        {
          code: '01',
          title: 'NSP OTR ಆ್ಯಪ್ ಮೂಲಕ ಆಧಾರ್ ಆಧಾರಿತ ಒನ್-ಟೈಮ್ ನೋಂದಣಿ ಕಡ್ಡಾಯ',
          summary:
            'ಹೊಸ ಮತ್ತು ನವೀಕರಣ ವಿದ್ಯಾರ್ಥಿಗಳು NSP OTR ಆ್ಯಪ್‌ನಲ್ಲಿ ಆಧಾರ್ ಫೇಸ್ ಆಥೆಂಟಿಕೇಶನ್ ಮೂಲಕ 14-ಅಂಕಿಯ OTR ಸಂಖ್ಯೆಯನ್ನು ಪಡೆಯುವುದು ಕಡ್ಡಾಯವಾಗಿದೆ. ಕೇಂದ್ರ ಯೋಜನೆಗಳು ಮತ್ತು ಕರ್ನಾಟಕ OBC SSP ಜೋಡಣೆಗೆ ಇದು ಅಗತ್ಯ.',
          actionTip: 'scholarships.gov.in ನಿಂದ ಅಧಿಕೃತ NSP OTR ಆ್ಯಪ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ ಮತ್ತು ಆಧಾರ್ ಲಿಂಕ್ ಆಗಿರುವ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ಸಿದ್ಧವಾಗಿಡಿ.',
        },
        {
          code: '02',
          title: 'AY 2026–27 ನಿಯಮ: ಒಂದು ಮೆರಿಟ್ + ಒಂದು ಅಥವಾ ಹೆಚ್ಚು ಕಲ್ಯಾಣ ಯೋಜನೆಗೆ ಅವಕಾಶ',
          summary:
            '2026–27 ಶೈಕ್ಷಣಿಕ ವರ್ಷದ ನಿಯಮದಂತೆ ವಿದ್ಯಾರ್ಥಿಗಳು ಒಂದು ಮೆರಿಟ್ ಆಧಾರಿತ ವಿದ್ಯಾರ್ಥಿವೇತನದ ಜೊತೆಗೆ ಒಂದೇ ಬಗೆಯ ಭತ್ಯೆಯನ್ನು ದ್ವಿಗುಣಗೊಳಿಸದೆ ಒಂದು ಅಥವಾ ಹೆಚ್ಚು ಕಲ್ಯಾಣ ಆಧಾರಿತ ಯೋಜನೆಗಳಿಗೆ (ಉದಾ: ವಿದ್ಯಾಸಿರಿ ಅಥವಾ ಕುಟುಂಬ ಕಲ್ಯಾಣ ಯೋಜನೆಗಳು) ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು.',
          actionTip: 'ದ್ವಿಗುಣ ಅರ್ಜಿ ತಿರಸ್ಕಾರ ತಪ್ಪಿಸಲು ಸ್ಕೀಮ್ ಮ್ಯಾಚ್ ಕಾರ್ಡ್‌ಗಳಲ್ಲಿರುವ ಸಂಯೋಜನೆ ನಿಯಮಗಳನ್ನು ಓದಿ.',
        },
      ],
      checklistSectionTitle: 'ತ್ವರಿತ ದಾಖಲೆಗಳ ಪರಿಶೀಲನಾ ಮಾರ್ಗದರ್ಶಿ',
      checklistSectionSubtitle:
        'SSP ಅಥವಾ NSP ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಮುನ್ನ ಈ 4 ಮೂಲ ದಾಖಲೆಗಳನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ. ಇಲ್ಲಿನ ಗುರುತುಗಳು ನಿಮ್ಮ ಮುಖ್ಯ ದಾಖಲೆ ಪಟ್ಟಿಯೊಂದಿಗೆ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಹೊಂದಾಣಿಕೆಯಾಗುತ್ತವೆ.',
      checklistProgressSuffix: 'ಪ್ರಮುಖ ದಾಖಲೆಗಳು ಸಿದ್ಧ',
      checklistSavedHint: 'ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಉಳಿಸಲಾಗಿದೆ',
      quickChecklist: [
        {
          docId: 'rd_caste_income',
          title: '15-ಅಂಕಿಯ RD ಜಾತಿ ಮತ್ತು ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ',
          description:
            'ನಾಡಕಚೇರಿಯಿಂದ ಪಡೆದ ಮಾನ್ಯ 15-ಅಂಕಿಯ RD ಪ್ರಮಾಣಪತ್ರದಲ್ಲಿ ವಿದ್ಯಾರ್ಥಿಯ ಹೆಸರು SSLC ಅಂಕಪಟ್ಟಿಯಂತೆಯೇ ಇರಬೇಕು.',
          verifyLabel: 'ನಾಡಕಚೇರಿಯಲ್ಲಿ ಪರಿಶೀಲಿಸಿ',
          verifyUrl: 'https://nadakacheri.karnataka.gov.in/',
        },
        {
          docId: 'kutumba_id',
          title: 'ಕರ್ನಾಟಕ ಕುಟುಂಬ ಐಡಿ (Kutumba ID)',
          description:
            'ಕರ್ನಾಟಕ SSP ಮತ್ತು ಸೇವಾ ಸಿಂಧು ಪರಿಶೀಲನೆಗೆ ಕುಟುಂಬದ ಎಲ್ಲಾ ಸದಸ್ಯರ ಆಧಾರ್ ಜೋಡಣೆಯಾದ ಕುಟುಂಬ ಐಡಿ ಅಗತ್ಯ.',
          verifyLabel: 'ಕುಟುಂಬ ಪೋರ್ಟಲ್ ತೆರೆಯಿರಿ',
          verifyUrl: 'https://kutumba.karnataka.gov.in/',
        },
        {
          docId: 'college_bonafide',
          title: 'ಕಾಲೇಜು e-Attestation ದೃಢೀಕರಣ',
          description:
            'ಆನ್‌ಲೈನ್ ಅರ್ಜಿ ಸಲ್ಲಿಸಿದ ನಂತರ ಶುಲ್ಕ ರಸೀದಿ ಮತ್ತು ಬೋನಫೈಡ್ ದಾಖಲೆಗಳನ್ನು ಕಾಲೇಜು ನೋಡಲ್ ಅಧಿಕಾರಿಯಿಂದ e-Attestation ಮಾಡಿಸಿ.',
          verifyLabel: 'SSP e-Attestation ಪೋರ್ಟಲ್',
          verifyUrl: 'https://ssp.postmatric.karnataka.gov.in/',
        },
        {
          docId: 'bank_npci',
          title: 'NPCI ಆಧಾರ್-ಬ್ಯಾಂಕ್ ಸೀಡಿಂಗ್ ಪರಿಶೀಲನೆ',
          description:
            'DBT ಹಣವು ನೇರವಾಗಿ ನಿಮ್ಮ NPCI ಆಧಾರ್ ಮ್ಯಾಪರ್ ಸೀಡ್ ಆದ ಸಕ್ರಿಯ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಮಾತ್ರ ಜಮೆಯಾಗುತ್ತದೆ.',
          verifyLabel: 'MyAadhaar ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ',
          verifyUrl: 'https://myaadhaar.uidai.gov.in/',
        },
      ],
    },
    about: {
      eyebrow: 'ಸ್ಕೀಮ್ ಮ್ಯಾಚ್ ಬಗ್ಗೆ · ನಾಗರಿಕ ಶಿಕ್ಷಣ ಉಪಕ್ರಮ',
      title: 'ಸರ್ಕಾರಿ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳ ಮಾಹಿತಿಯನ್ನು ಸರಳಗೊಳಿಸಲು ವಿದ್ಯಾರ್ಥಿಗಳು ನಿರ್ಮಿಸಿದ ವೇದಿಕೆ.',
      subtitle:
        'ಕರ್ನಾಟಕ SSP, ಸೇವಾ ಸಿಂಧು ಮತ್ತು ಕೇಂದ್ರ NSP ಪೋರ್ಟಲ್‌ಗಳ ನಿಯಮಗಳನ್ನು ದ್ವಿಭಾಷೆಯಲ್ಲಿ (ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಕನ್ನಡ) ಸ್ಪಷ್ಟವಾಗಿ ತೋರಿಸುವ ಸಾರ್ವಜನಿಕ ಜಾಗೃತಿ ಸಾಧನ.',
      courseCardTitle: 'ಶೈಕ್ಷಣಿಕ ಯೋಜನೆ ವಿವರಗಳು',
      courseCodeLabel: 'ವಿಷಯ ಸಂಕೇತ',
      courseCodeValue: '1BCP308 · 3ನೇ ಸೆಮಿಸ್ಟರ್ CSE ಸಮುದಾಯ ಯೋಜನೆ',
      sdgLabel: 'ಜಾಗತಿಕ ಗುರಿ',
      sdgValue: 'UN SDG 4 — ಗುಣಮಟ್ಟದ ಶಿಕ್ಷಣ',
      institutionLabel: 'ಸಂಸ್ಥೆ',
      institutionValue: 'ಕೇಂಬ್ರಿಡ್ಜ್ ಇನ್‌ಸ್ಟಿಟ್ಯೂಟ್ ಆಫ್ ಟೆಕ್ನಾಲಜಿ, ಬೆಂಗಳೂರು',
      missionHeading: 'ನಮ್ಮ ಉದ್ದೇಶ',
      missionBody:
        'ಪ್ರತಿ ವರ್ಷ ಕೊನೆಯ ದಿನಾಂಕಗಳ ಗೊಂದಲ, ಆದಾಯ ಮಿತಿ, NSP OTR ಜೋಡಣೆ ಮತ್ತು NPCI ಸೀಡಿಂಗ್ ಸಮಸ್ಯೆಗಳಿಂದ ಸಾವಿರಾರು ಅರ್ಹ ವಿದ್ಯಾರ್ಥಿಗಳು ವಿದ್ಯಾರ್ಥಿವೇತನದಿಂದ ವಂಚಿತರಾಗುತ್ತಾರೆ. ಲಾಗಿನ್ ರಹಿತವಾಗಿ ಬ್ರೌಸರ್‌ನಲ್ಲೇ ಕಾರ್ಯನಿರ್ವಹಿಸುವ ಸ್ಕೀಮ್ ಮ್ಯಾಚ್ ವಿದ್ಯಾರ್ಥಿಗಳು ಮತ್ತು ಪೋಷಕರಿಗೆ ನಿಖರ ಮಾರ್ಗದರ್ಶನ ನೀಡುತ್ತದೆ.',
      pillars: [
        {
          code: '01',
          title: 'ಸ್ಪಷ್ಟ ಅರ್ಹತಾ ವಿಶ್ಲೇಷಣೆ',
          description:
            'ಪ್ರತಿ ಯೋಜನೆಗೂ ನೀವು ಏಕೆ ಅರ್ಹರು ಅಥವಾ ಯಾವ ಆದಾಯ/ಅಂಕ ನಿಯಮದಿಂದ ಅನರ್ಹರು ಎಂಬುದನ್ನು ತಕ್ಷಣ ತೋರಿಸುತ್ತದೆ.',
        },
        {
          code: '02',
          title: 'ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್ ಸೌಲಭ್ಯ',
          description:
            'ಗ್ರಾಮೀಣ ಮತ್ತು ನಗರ ಪ್ರದೇಶದ ವಿದ್ಯಾರ್ಥಿಗಳು ಹಾಗೂ ಪೋಷಕರು ಸುಲಭವಾಗಿ ಕನ್ನಡದಲ್ಲೇ ಎಲ್ಲಾ ನಿಯಮಗಳನ್ನು ಓದಬಹುದು.',
        },
        {
          code: '03',
          title: 'ಗೌಪ್ಯತೆ-ಆಧಾರಿತ ವಿನ್ಯಾಸ',
          description:
            'ಯಾವುದೇ ಲಾಗಿನ್ ಅಥವಾ ಸರ್ವರ್ ಸಂಗ್ರಹಣೆ ಇಲ್ಲ; ನಿಮ್ಮ ದಾಖಲೆ ಪಟ್ಟಿ ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿಯೇ ಸುರಕ್ಷಿತವಾಗಿರುತ್ತದೆ.',
        },
      ],
      teamHeading: 'ಯೋಜನಾ ತಂಡ (ಕೇಂಬ್ರಿಡ್ಜ್ ಇನ್‌ಸ್ಟಿಟ್ಯೂಟ್ ಆಫ್ ಟೆಕ್ನಾಲಜಿ, ಬೆಂಗಳೂರು)',
      teamSubtitle: '3ನೇ ಸೆಮಿಸ್ಟರ್ ಕಂಪ್ಯೂಟರ್ ಸೈನ್ಸ್ & ಎಂಜಿನಿಯರಿಂಗ್ · ಸಮುದಾಯ ಯೋಜನೆ 1BCP308',
      teamMembers: [
        {
          code: 'DIP02',
          name: 'ಆದರ್ಶ ಯಲಗೌಡ್ (Adarsh Yalagoud)',
          role: 'ತಂಡದ ಸದಸ್ಯ · ಯೋಜನೆ ಸಂಶೋಧನೆ ಮತ್ತು ನಿಯಮಗಳ ವಿನ್ಯಾಸ',
        },
        {
          code: 'DIP05',
          name: 'ಚರಣ್ ಎ (Charan A)',
          role: 'ತಂಡದ ಸದಸ್ಯ · ಅರ್ಹತಾ ತರ್ಕ ಮತ್ತು ಕನ್ನಡ ಭಾಷಾಂತರ',
        },
        {
          code: 'DIP07',
          name: 'ದಿಲೀಪ್ ಕುಮಾರ್ ಜಿಎಂ (Dhileep Kumar GM)',
          role: 'ತಂಡದ ಸದಸ್ಯ · ಮುಂಭಾಗದ ವಿನ್ಯಾಸ ಮತ್ತು ಬಳಕೆದಾರರ ಅನುಭವ',
        },
      ],
    },
    contact: {
      eyebrow: 'ಪ್ರತಿಕ್ರಿಯೆ ಮತ್ತು ಮಾಹಿತಿ ನವೀಕರಣ',
      title: 'ಸಂಪರ್ಕಿಸಿ / ಹಳೆಯ ಯೋಜನೆ ವರದಿ ಮಾಡಿ',
      subtitle:
        'ವಿಸ್ತರಿಸಲಾದ SSP ಕೊನೆಯ ದಿನಾಂಕ, ಆದಾಯ ಮಿತಿ ಬದಲಾವಣೆ ಅಥವಾ ಲಿಂಕ್ ದೋಷ ಕಂಡುಬಂದಲ್ಲಿ ಕೆಳಗೆ ತಿಳಿಸಿ.',
      formTitle: 'ಹಳೆಯ ಯೋಜನೆ ವರದಿ / ಪ್ರತಿಕ್ರಿಯೆ ಫಾರ್ಮ್',
      formSubtitle:
        'ಯಾವುದೇ ಸರ್ವರ್ ಟ್ರ್ಯಾಕಿಂಗ್ ಇಲ್ಲದೆ ತಕ್ಷಣವೇ ದೃಢೀಕರಣ ನೀಡುವ ಕ್ಲೈಂಟ್-ಸೈಡ್ ಫಾರ್ಮ್.',
      fields: {
        nameLabel: 'ನಿಮ್ಮ ಹೆಸರು',
        namePlaceholder: 'ಉದಾ: ರಕ್ಷಿತ್ ಕೆ',
        emailLabel: 'ಇಮೇಲ್ (ಐಚ್ಛಿಕ)',
        emailPlaceholder: 'you@example.com',
        topicLabel: 'ಪ್ರತಿಕ್ರಿಯೆ ವಿಭಾಗ',
        schemeLabel: 'ಯೋಜನೆ ಅಥವಾ ಪೋರ್ಟಲ್ ಹೆಸರು (ಐಚ್ಛಿಕ)',
        schemePlaceholder: 'ಉದಾ: ಕರ್ನಾಟಕ SSP OBC ವಿದ್ಯಾರ್ಥಿವೇತನ',
        detailsLabel: 'ವಿವರಗಳು / ತಿದ್ದುಪಡಿ',
        detailsPlaceholder:
          'ನವೀಕರಿಸಿದ ಕೊನೆಯ ದಿನಾಂಕ, ಸರ್ಕಾರಿ ಸುತ್ತೋಲೆ ಅಥವಾ ನಿಮ್ಮ ಸಲಹೆಯನ್ನು ಇಲ್ಲಿ ಬರೆಯಿರಿ...',
      },
      topics: [
        { value: 'outdated_deadline', label: 'ಹಳೆಯ ಕೊನೆಯ ದಿನಾಂಕ / ದಿನಾಂಕ ವಿಸ್ತರಣೆ' },
        { value: 'eligibility_rule', label: 'ಅರ್ಹತಾ ನಿಯಮ / ಆದಾಯ ಮಿತಿ ತಿದ್ದುಪಡಿ' },
        { value: 'new_scheme', label: 'ಹೊಸ ವಿದ್ಯಾರ್ಥಿವೇತನ ಯೋಜನೆ ಸಲಹೆ' },
        { value: 'general_feedback', label: 'ಸಾಮಾನ್ಯ ಪ್ರತಿಕ್ರಿಯೆ / ದೋಷ ವರದಿ' },
      ],
      submitBtn: 'ಪ್ರತಿಕ್ರಿಯೆ ಸಲ್ಲಿಸಿ',
      submitAnotherBtn: 'ಮತ್ತೊಂದು ವರದಿ ಕಳುಹಿಸಿ',
      confirmationTitle: 'ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯೆ ದಾಖಲಾಗಿದೆ — ಧನ್ಯವಾದಗಳು!',
      confirmationBody:
        'ಸ್ಕೀಮ್ ಮ್ಯಾಚ್ 100% ಕ್ಲೈಂಟ್-ಸೈಡ್ ಸಾಧನವಾಗಿರುವುದರಿಂದ ತುರ್ತು ಅರ್ಜಿ ದಿನಾಂಕಗಳನ್ನು ಪಕ್ಕದಲ್ಲಿರುವ ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್‌ಗಳಲ್ಲಿಯೂ ನೇರವಾಗಿ ಪರಿಶೀಲಿಸಲು ವಿನಂತಿ.',
      confirmationRefLabel: 'ಉಲ್ಲೇಖ ಸಂಖ್ಯೆ',
      portalsTitle: 'ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್‌ಗಳು',
      portalsSubtitle:
        'ಅಧಿಕೃತ ಅರ್ಜಿ ಸಲ್ಲಿಕೆ ಮತ್ತು ದೂರುಗಳಿಗಾಗಿ ಕೇವಲ ಸರ್ಕಾರಿ ವೆಬ್‌ಸೈಟ್‌ಗಳನ್ನು ಮಾತ್ರ ಬಳಸಿ:',
      officialPortals: [
        {
          id: 'ssp',
          title: 'ಕರ್ನಾಟಕ ರಾಜ್ಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್ (SSP)',
          domain: 'ssp.postmatric.karnataka.gov.in',
          url: 'https://ssp.postmatric.karnataka.gov.in/',
          description: 'SC, ST, OBC, ಅಲ್ಪಸಂಖ್ಯಾತ, DTE ಮತ್ತು ವಿದ್ಯಾಸಿರಿ ಅರ್ಜಿಗಳು ಹಾಗೂ e-Attestation.',
        },
        {
          id: 'nsp',
          title: 'ರಾಷ್ಟ್ರೀಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್ (NSP)',
          domain: 'scholarships.gov.in',
          url: 'https://scholarships.gov.in/',
          description: 'ಕೇಂದ್ರ ವಲಯ, AICTE ಪ್ರಗತಿ/ಸಕ್ಷಮ್/ಸ್ವನಾಥ್, PM-YASASVI ಮತ್ತು 14-ಅಂಕಿಯ OTR.',
        },
        {
          id: 'sevasindhu',
          title: 'ಸೇವಾ ಸಿಂಧು ಕರ್ನಾಟಕ ಪೋರ್ಟಲ್',
          domain: 'sevasindhu.karnataka.gov.in',
          url: 'https://sevasindhu.karnataka.gov.in/',
          description: 'ಗೃಹ ಲಕ್ಷ್ಮಿ, ಯುವ ನಿಧಿ, ಕಟ್ಟಡ ಕಾರ್ಮಿಕರ (KBOCWWB) ಮತ್ತು ಕಾರ್ಮಿಕ ಕಲ್ಯಾಣ ಯೋಜನೆಗಳು.',
        },
      ],
    },
    disclaimer: {
      eyebrow: 'ಕಾನೂನು ಸೂಚನೆ · ಜಾಗೃತಿ ಸಾಧನ ಮಾಹಿತಿ',
      title: 'ಹಕ್ಕುತ್ಯಾಗ (Disclaimer)',
      subtitle:
        'ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಸಂಯೋಜನೆ, 2026–27 ಸುತ್ತೋಲೆಗಳ ನಿಖರತೆ ಮತ್ತು ಅರ್ಜಿದಾರರ ಜವಾಬ್ದಾರಿ ಕುರಿತು ಪ್ರಮುಖ ಮಾಹಿತಿ.',
      highlightTitle: 'ವಾಣಿಜ್ಯೇತರ, ವಿದ್ಯಾರ್ಥಿಗಳು ನಿರ್ಮಿಸಿದ ಜಾಗೃತಿ ಸಾಧನ',
      highlightBody:
        'ಸ್ಕೀಮ್ ಮ್ಯಾಚ್ ಕೇಂಬ್ರಿಡ್ಜ್ ಇನ್‌ಸ್ಟಿಟ್ಯೂಟ್ ಆಫ್ ಟೆಕ್ನಾಲಜಿ, ಬೆಂಗಳೂರು ವಿದ್ಯಾರ್ಥಿಗಳು (1BCP308) ನಿರ್ಮಿಸಿದ ಸ್ವತಂತ್ರ, ವಾಣಿಜ್ಯೇತರ ಶೈಕ್ಷಣಿಕ ಜಾಗೃತಿ ಯೋಜನೆಯಾಗಿದೆ. ಇದು ಕರ್ನಾಟಕ ಸರ್ಕಾರ, ಭಾರತ ಸರ್ಕಾರ, SSP, NSP ಅಥವಾ ಸೇವಾ ಸಿಂಧು ಜೊತೆ ಅಧಿಕೃತವಾಗಿ ಸಂಯೋಜಿತವಾಗಿಲ್ಲ.',
      cards: [
        {
          code: '01',
          title: 'ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗಳಲ್ಲಿ ನಿಯಮ ಪರಿಶೀಲಿಸಿ',
          body: 'ಸರ್ಕಾರಿ ಇಲಾಖೆಗಳು ಆದಾಯ ಮಿತಿ, ಕೊನೆಯ ದಿನಾಂಕ ವಿಸ್ತರಣೆ ಮತ್ತು e-Attestation ನಿಯಮಗಳನ್ನು ಪರಿಷ್ಕರಿಸುತ್ತವೆ. ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಮುನ್ನ ssp.postmatric.karnataka.gov.in, scholarships.gov.in ಅಥವಾ sevasindhu.karnataka.gov.in ನಲ್ಲಿ ಅಂತಿಮ ಮಾಹಿತಿ ಪರಿಶೀಲಿಸಿ.',
        },
        {
          code: '02',
          title: 'ಮಾರ್ಗದರ್ಶಕ ಅರ್ಹತಾ ಫಲಿತಾಂಶ',
          body: 'ಇಲ್ಲಿ ಕಾಣುವ ಅರ್ಹತೆಯು ನೀವು ಆಯ್ಕೆ ಮಾಡಿದ 9 ವಿವರಗಳ ಆಧಾರಿತ ಪ್ರಾಥಮಿಕ ಮಾರ್ಗದರ್ಶನವಾಗಿದೆ. ಅಂತಿಮ ಮಂಜೂರಾತಿ ಸರ್ಕಾರದ e-KYC, ಕುಟುಂಬ ಪರಿಶೀಲನೆ ಮತ್ತು ಕಾಲೇಜು ದೃಢೀಕರಣವನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ.',
        },
        {
          code: '03',
          title: 'ಯಾವುದೇ ಶುಲ್ಕ ಅಥವಾ ಮಧ್ಯವರ್ತಿಗಳಿಲ್ಲ',
          body: 'ಸ್ಕೀಮ್ ಮ್ಯಾಚ್ ಯಾವುದೇ ಶುಲ್ಕ ಪಡೆಯುವುದಿಲ್ಲ, ಆಧಾರ್ ಅಥವಾ ಬ್ಯಾಂಕ್ ಸಂಖ್ಯೆ ಸಂಗ್ರಹಿಸುವುದಿಲ್ಲ ಮತ್ತು ನಿಮ್ಮ ಪರವಾಗಿ ಅರ್ಜಿ ಸಲ್ಲಿಸುವುದಿಲ್ಲ.',
        },
      ],
    },
    privacy: {
      eyebrow: 'ಶೂನ್ಯ-ಟ್ರ್ಯಾಕಿಂಗ್ ವಿನ್ಯಾಸ',
      title: 'ಗೌಪ್ಯತಾ ನೀತಿ (Privacy Policy)',
      subtitle:
        'ವಿದ್ಯಾರ್ಥಿಗಳು ಮತ್ತು ಕುಟುಂಬಗಳು ತಮ್ಮ ಖಾಸಗಿ ಮಾಹಿತಿಯನ್ನು ಹಂಚಿಕೊಳ್ಳದೆ ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಲು ವಿನ್ಯಾಸಗೊಳಿಸಲಾಗಿದೆ.',
      highlightTitle: '100% ಕ್ಲೈಂಟ್-ಸೈಡ್ ಪ್ರಕ್ರಿಯೆ · ಯಾವುದೇ ಸರ್ವರ್ ಸಂಗ್ರಹಣೆ ಅಥವಾ ಟ್ರ್ಯಾಕಿಂಗ್ ಇಲ್ಲ',
      highlightBody:
        'ಸ್ಕೀಮ್ ಮ್ಯಾಚ್ ಸಂಪೂರ್ಣವಾಗಿ ನಿಮ್ಮ ಬ್ರೌಸರ್ ಒಳಗೇ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ. ನಾವು ಯಾವುದೇ ಡೇಟಾಬೇಸ್, ಖಾತೆ ಲಾಗಿನ್, ಕುಕೀ ಅಥವಾ ಟ್ರ್ಯಾಕಿಂಗ್ ಬಳಸುವುದಿಲ್ಲ. ನಿಮ್ಮ ಆದಾಯ, ಜಾತಿ ಅಥವಾ ದಾಖಲೆಗಳ ಮಾಹಿತಿ ನಿಮ್ಮ ಸಾಧನದಿಂದ ಹೊರಹೋಗುವುದಿಲ್ಲ.',
      storageTitle: 'ನಿಮ್ಮ ಬ್ರೌಸರ್ localStorage ನಲ್ಲಿ ಉಳಿಯುವ ಮಾಹಿತಿ',
      storageSubtitle:
        'ಪುಟವನ್ನು ರಿಫ್ರೆಶ್ ಮಾಡಿದಾಗ ನಿಮ್ಮ ಪ್ರಗತಿ ಉಳಿಯಲು ಈ ಕೆಳಗಿನವು ಮಾತ್ರ ನಿಮ್ಮ ಸಾಧನದಲ್ಲಿ ಉಳಿಯುತ್ತವೆ:',
      storageItems: [
        {
          keyName: 'schemematch_checked_docs_v1',
          purpose: 'ನೀವು ಸಿದ್ಧವೆಂದು ಗುರುತಿಸಿದ ದಾಖಲೆಗಳ ಪಟ್ಟಿ (ಆಧಾರ್, RD ಪ್ರಮಾಣಪತ್ರ, ಕುಟುಂಬ ಐಡಿ ಇತ್ಯಾದಿ).',
        },
        {
          keyName: 'schemematch_saved_schemes_v1',
          purpose: 'ನೀವು ಉಳಿಸಿದ ಯೋಜನೆಗಳು ಮತ್ತು ಅರ್ಜಿ ಹಂತದ ಸ್ಥಿತಿ.',
        },
        {
          keyName: 'schemematch_lang_v1',
          purpose: 'ನಿಮ್ಮ ಭಾಷಾ ಆಯ್ಕೆ (ಇಂಗ್ಲಿಷ್ ಅಥವಾ ಕನ್ನಡ).',
        },
      ],
      clearStorageBtn: 'ಉಳಿಸಿದ ಬ್ರೌಸರ್ ಡೇಟಾ ಅಳಿಸಿ',
      clearedMessage: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಉಳಿಸಲಾಗಿದ್ದ ದಾಖಲೆ ಪಟ್ಟಿ ಮತ್ತು ಯೋಜನೆಗಳ ಡೇಟಾವನ್ನು ಅಳಿಸಲಾಗಿದೆ.',
    },
    terms: {
      eyebrow: 'ಬಳಕೆಯ ಮಾರ್ಗಸೂಚಿಗಳು',
      title: 'ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳು',
      subtitle:
        'ಸ್ಕೀಮ್ ಮ್ಯಾಚ್ ಶೈಕ್ಷಣಿಕ ಮತ್ತು ಮಾಹಿತಿ ಬಳಕೆಗೆ ಸಂಬಂಧಿಸಿದ 4 ಪ್ರಮುಖ ನಿಯಮಗಳು.',
      points: [
        {
          number: '01',
          title: 'ಮಾಹಿತಿ ಉದ್ದೇಶಕ್ಕಾಗಿ ಮಾತ್ರ',
          body: 'ಸ್ಕೀಮ್ ಮ್ಯಾಚ್ ವಿದ್ಯಾರ್ಥಿಗಳು ಮತ್ತು ಕುಟುಂಬಗಳ ಜಾಗೃತಿಗಾಗಿ ಉಚಿತವಾಗಿ ನೀಡಲಾದ ಶೈಕ್ಷಣಿಕ ಮಾರ್ಗದರ್ಶನ ಸಾಧನವಾಗಿದೆ; ಇದರ ಬಳಕೆಯು ಅಧಿಕೃತ ಅರ್ಜಿ ಸಲ್ಲಿಕೆಯಲ್ಲ.',
        },
        {
          number: '02',
          title: 'ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗಳಲ್ಲಿ ಅಂತಿಮ ದಿನಾಂಕ ಪರಿಶೀಲಿಸಿ',
          body: 'ಬಳಕೆದಾರರು ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಮುನ್ನ ಕೊನೆಯ ದಿನಾಂಕಗಳು, ವಿಸ್ತರಣೆಗಳು, ಆದಾಯ ಮಿತಿ ಮತ್ತು ದಾಖಲೆ ನಿಯಮಗಳನ್ನು ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್‌ಗಳಲ್ಲಿ (SSP, NSP, ಸೇವಾ ಸಿಂಧು) ಸ್ವತಂತ್ರವಾಗಿ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಬೇಕು.',
        },
        {
          number: '03',
          title: 'ವಿದ್ಯಾರ್ಥಿವೇತನ ಮಂಜೂರಾತಿ ಖಾತರಿಯಿಲ್ಲ',
          body: 'ಇಲ್ಲಿನ ಅರ್ಹತಾ ಹೊಂದಾಣಿಕೆಯು ಪ್ರಕಟಿತ ನಿಯಮಗಳ ಆಧಾರದಲ್ಲಿದೆ; ಅಂತಿಮ ಅನುಮೋದನೆ, ಕಾಲೇಜು e-Attestation ಮತ್ತು DBT ಪಾವತಿ ಸಂಪೂರ್ಣವಾಗಿ ಸಂಬಂಧಿತ ಸರ್ಕಾರಿ ಇಲಾಖೆಗಳಿಗೆ ಒಳಪಟ್ಟಿರುತ್ತದೆ.',
        },
        {
          number: '04',
          title: 'ವಾಣಿಜ್ಯೇತರ ಶೈಕ್ಷಣಿಕ ಬಳಕೆ',
          body: 'UN SDG 4 ಅಡಿಯಲ್ಲಿ ವಿದ್ಯಾರ್ಥಿಗಳ ನೆರವಿಗಾಗಿ ಈ ಮಾಹಿತಿಯನ್ನು ಸಂಗ್ರಹಿಸಲಾಗಿದೆ; ವೈಯಕ್ತಿಕ ಅಥವಾ ಕಾಲೇಜು ಮಾರ್ಗದರ್ಶನಕ್ಕಾಗಿ ವರದಿ ಮುದ್ರಣ ಮತ್ತು ಲಿಂಕ್ ಹಂಚಿಕೆಗೆ ಮುಕ್ತ ಅವಕಾಶವಿದೆ.',
        },
      ],
    },
    validation: {
      nameRequired: 'ದಯವಿಟ್ಟು ಪ್ರತಿಕ್ರಿಯೆ ಸಲ್ಲಿಸುವ ಮುನ್ನ ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.',
      invalidEmail: 'ಮಾನ್ಯ ಇಮೇಲ್ ವಿಳಾಸವನ್ನು ನಮೂದಿಸಿ ಅಥವಾ ಖಾಲಿ ಬಿಡಿ.',
      detailsTooShort: 'ದಯವಿಟ್ಟು ಕನಿಷ್ಠ 10 ಅಕ್ಷರಗಳಷ್ಟು ವಿವರವಾದ ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ಬರೆಯಿರಿ.',
    },
  },
};
