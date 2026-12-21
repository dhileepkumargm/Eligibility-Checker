import type { ReportStudent } from '../data/reportTemplate';
import { DEMO_PRESETS, DOCS, SCHEMES } from '../data/schemes';
import type { PortalType, Scheme } from '../types/scheme';
import { evaluateAllSchemes } from './matching';

export const REPORT_REF_DATE = new Date('2026-12-18T00:00:00Z');

export const REPORT_FRONT_PAGE_COUNT = 9;
export const REPORT_BODY_CORE_PAGES = 24;
export const REPORT_APPENDIX_PAGES = 3;

export interface TocEntry {
  chapter: string;
  title: string;
  pageNo: string;
  isSubItem?: boolean;
  targetId: string;
  isAppendix?: boolean;
}

export interface ListEntry {
  number: string;
  name: string;
  pageNo: string;
  targetId: string;
  isAppendix?: boolean;
}

export interface BenefitHighlightItem {
  id: string;
  shortName: string;
  portal: PortalType;
  maxAnnualInr: number;
}

export interface ReportMetricsSnapshot {
  totalSchemes: number;
  totalUniqueDocs: number;
  portalCounts: Record<PortalType, number>;
  activeDeadlineCount: number;
  closingSoonCount: number;
  activeLaterCount: number;
  closedPhaseOneCount: number;
  rollingCount: number;
  benefitHighlights: BenefitHighlightItem[];
  presetResults: Array<{
    id: string;
    label: string;
    matchedCount: number;
    maxSupportInr: number;
    closingSoonCount: number;
    sspCount: number;
    nspCount: number;
    sevaCount: number;
  }>;
}

export function formatStudentListInline(students: ReportStudent[]): string {
  const valid = students.filter((s) => s.name.trim().length > 0);
  if (valid.length === 0) return 'Student Name (USN)';
  return valid
    .map((s) => (s.usn.trim() ? `${s.name.trim()} (${s.usn.trim()})` : s.name.trim()))
    .join(', ');
}

export function formatGuideName(raw: string): string {
  const trimmed = raw.trim().replace(/\s+/g, ' ');
  if (!trimmed) return 'Mr. Surya B S';
  return trimmed.replace(/\b(Mr|Ms|Mrs|Dr)(?!\.)\s+/gi, (match) => {
    const honorific = match.trim();
    const capitalized = honorific.charAt(0).toUpperCase() + honorific.slice(1).toLowerCase();
    return `${capitalized}. `;
  });
}

export function getDeclarationPronoun(students: ReportStudent[]): {
  subject: string;
  object: string;
  possessive: string;
  singular: boolean;
} {
  const validCount = students.filter((s) => s.name.trim().length > 0).length;
  if (validCount <= 1) {
    return {
      subject: 'I',
      object: 'me',
      possessive: 'my',
      singular: true,
    };
  }
  return {
    subject: 'We',
    object: 'us',
    possessive: 'our',
    singular: false,
  };
}

function abbreviateSchemeTitle(scheme: Scheme): string {
  const t = scheme.title.en;
  if (t.length <= 28) return t;
  return `${t.slice(0, 26).trim()}…`;
}

export function computeRealReportMetrics(
  referenceDate: Date = REPORT_REF_DATE
): ReportMetricsSnapshot {
  const portalCounts: Record<PortalType, number> = {
    'Karnataka SSP': 0,
    'National Portal (NSP)': 0,
    'Seva Sindhu / Welfare': 0,
  };

  let activeDeadlineCount = 0;
  let closingSoonCount = 0;
  let activeLaterCount = 0;
  let closedPhaseOneCount = 0;
  let rollingCount = 0;

  for (const s of SCHEMES) {
    portalCounts[s.portalType] += 1;
    if (!s.deadlineIso) {
      rollingCount += 1;
    } else {
      const target = new Date(`${s.deadlineIso}T00:00:00Z`).getTime();
      const diffDays = Math.ceil(
        (target - referenceDate.getTime()) / (1000 * 60 * 60 * 24)
      );
      if (diffDays < 0) {
        closedPhaseOneCount += 1;
      } else {
        activeDeadlineCount += 1;
        if (diffDays <= 30) {
          closingSoonCount += 1;
        } else {
          activeLaterCount += 1;
        }
      }
    }
  }

  const benefitHighlights: BenefitHighlightItem[] = [...SCHEMES]
    .sort((a, b) => {
      const maxA = Math.max(a.annualEstimateInr, a.hostellerAnnualEstimateInr ?? 0);
      const maxB = Math.max(b.annualEstimateInr, b.hostellerAnnualEstimateInr ?? 0);
      return maxB - maxA;
    })
    .slice(0, 8)
    .map((s) => ({
      id: s.id,
      shortName: abbreviateSchemeTitle(s),
      portal: s.portalType,
      maxAnnualInr: Math.max(s.annualEstimateInr, s.hostellerAnnualEstimateInr ?? 0),
    }));

  const presetResults = DEMO_PRESETS.map((preset) => {
    const evals = evaluateAllSchemes(SCHEMES, preset.profile, referenceDate);
    const matched = evals.filter((e) => e.isMatched);
    const maxSupportInr = matched.reduce(
      (max, item) => Math.max(max, item.effectiveAnnualEstimateInr),
      0
    );
    const presetClosingSoon = matched.filter((e) => e.urgency.isClosingSoon).length;

    return {
      id: preset.id,
      label: preset.label.en,
      matchedCount: matched.length,
      maxSupportInr,
      closingSoonCount: presetClosingSoon,
      sspCount: matched.filter((e) => e.scheme.portalType === 'Karnataka SSP').length,
      nspCount: matched.filter((e) => e.scheme.portalType === 'National Portal (NSP)').length,
      sevaCount: matched.filter((e) => e.scheme.portalType === 'Seva Sindhu / Welfare').length,
    };
  });

  return {
    totalSchemes: SCHEMES.length,
    totalUniqueDocs: Object.keys(DOCS).length,
    portalCounts,
    activeDeadlineCount,
    closingSoonCount,
    activeLaterCount,
    closedPhaseOneCount,
    rollingCount,
    benefitHighlights,
    presetResults,
  };
}

export const REPORT_TOC_PAGE_1: TocEntry[] = [
  { chapter: 'Chapter 1', title: 'Introduction', pageNo: '1', targetId: 'rpt-ch1' },
  { chapter: '', title: '1.1 Background & Motivation', pageNo: '1', isSubItem: true, targetId: 'rpt-ch1' },
  { chapter: '', title: '1.2 Problem Statement & 1.3 Objectives', pageNo: '2', isSubItem: true, targetId: 'rpt-ch1-p2' },
  { chapter: '', title: '1.4 Scope & 1.5 Significance (UN SDG 4)', pageNo: '3', isSubItem: true, targetId: 'rpt-ch1-p3' },
  { chapter: 'Chapter 2', title: 'Literature Survey', pageNo: '4', targetId: 'rpt-ch2' },
  { chapter: '', title: '2.1 Digital Public Infrastructure Review', pageNo: '4', isSubItem: true, targetId: 'rpt-ch2' },
  { chapter: '', title: '2.2 Verification Ecosystems & Accessibility', pageNo: '5', isSubItem: true, targetId: 'rpt-ch2-p2' },
  { chapter: '', title: 'Table 2.1 Existing Portals Overview', pageNo: '6', isSubItem: true, targetId: 'rpt-ch2-p3' },
  { chapter: '', title: '2.3 Research Gap & SchemeMatch Positioning', pageNo: '7', isSubItem: true, targetId: 'rpt-ch2-p4' },
  { chapter: 'Chapter 3', title: 'Methodology & Architecture', pageNo: '8', targetId: 'rpt-ch3' },
  { chapter: '', title: '3.1 End-to-End Overview Diagram', pageNo: '8', isSubItem: true, targetId: 'rpt-ch3' },
  { chapter: '', title: '3.2 Student Details & Income Bands', pageNo: '9', isSubItem: true, targetId: 'rpt-ch3-p2' },
  { chapter: '', title: '3.3 Simple 9-Check Eligibility Guide', pageNo: '10', isSubItem: true, targetId: 'rpt-ch3-p3' },
  { chapter: '', title: '3.4 Deadline Priority & 5-Step Journey', pageNo: '11', isSubItem: true, targetId: 'rpt-ch3-p4' },
  { chapter: '', title: '3.5 Bilingual Design & Rule Flow', pageNo: '12', isSubItem: true, targetId: 'rpt-ch3-p5' },
];

export const REPORT_TOC_PAGE_2: TocEntry[] = [
  { chapter: 'Chapter 4', title: 'Implementation & Verification', pageNo: '13', targetId: 'rpt-ch4' },
  { chapter: '', title: '4.1 How the Application Is Organized', pageNo: '13', isSubItem: true, targetId: 'rpt-ch4' },
  { chapter: '', title: '4.2 Working Application Screenshots', pageNo: '14', isSubItem: true, targetId: 'rpt-ch4-p2' },
  { chapter: '', title: '4.3 Matching Example & 4.4 Privacy / Print', pageNo: '15', isSubItem: true, targetId: 'rpt-ch4-p3' },
  { chapter: '', title: '4.5 Automated Quality Checks & Browser QA', pageNo: '16', isSubItem: true, targetId: 'rpt-ch4-p4' },
  { chapter: '', title: '4.6 Software and Hardware Requirements', pageNo: '17', isSubItem: true, targetId: 'rpt-ch4-p5' },
  { chapter: 'Chapter 5', title: 'Results And Discussion', pageNo: '18', targetId: 'rpt-ch5' },
  { chapter: '', title: '5.1 Dataset Coverage & Portal Distribution', pageNo: '18', isSubItem: true, targetId: 'rpt-ch5' },
  { chapter: '', title: '5.2 Deadline Status & Benefit Range Analysis', pageNo: '19', isSubItem: true, targetId: 'rpt-ch5-p2' },
  { chapter: '', title: '5.3 Sample Student Profile Evaluation', pageNo: '20', isSubItem: true, targetId: 'rpt-ch5-p3' },
  { chapter: '', title: '5.4 Comparative Analysis & Summary', pageNo: '21', isSubItem: true, targetId: 'rpt-ch5-p4' },
  { chapter: 'Chapter 6', title: 'Conclusion & Future Roadmap', pageNo: '22', targetId: 'rpt-ch6' },
  { chapter: '', title: 'References ([1]–[20])', pageNo: '23–24', targetId: 'rpt-refs' },
  { chapter: 'Appendix A', title: 'Complete AY 2026–27 Scheme Directory (1–20)', pageNo: '25–26', targetId: 'rpt-app-a', isAppendix: true },
  { chapter: 'Appendix B', title: 'Verification Document Registry (14 Docs)', pageNo: '27', targetId: 'rpt-app-b', isAppendix: true },
];

export const REPORT_LIST_OF_FIGURES: ListEntry[] = [
  { number: '3.1', name: 'SchemeMatch System Overview Diagram', pageNo: '8', targetId: 'rpt-ch3' },
  { number: '3.2', name: 'Family Income Bands & Major Scholarship Eligibility Limits', pageNo: '9', targetId: 'rpt-ch3-p2' },
  { number: '3.3', name: 'Five-Step Student Journey from Checking to Applying', pageNo: '11', targetId: 'rpt-ch3-p4' },
  { number: '3.4', name: 'Step-by-Step Eligibility Check Flow Diagram', pageNo: '12', targetId: 'rpt-ch3-p5' },
  { number: '4.1', name: 'Simple Building Blocks of the SchemeMatch Application', pageNo: '13', targetId: 'rpt-ch4' },
  { number: '4.2', name: 'Eligibility Checker & Student Form (English)', pageNo: '14', targetId: 'rpt-ch4-p2' },
  { number: '4.3', name: 'Matched Schemes, Summary Bar & Filters', pageNo: '14', targetId: 'rpt-ch4-p2' },
  { number: '4.4', name: 'Bilingual Kannada (ಕನ್ನಡ) View', pageNo: '14', targetId: 'rpt-ch4-p2' },
  { number: '4.5', name: 'Academic Guides & SSP Deadlines', pageNo: '14', targetId: 'rpt-ch4-p2' },
  { number: '4.6', name: 'Mobile Responsive View', pageNo: '14', targetId: 'rpt-ch4-p2' },
  { number: '5.1', name: 'Number of Schemes by Official Portal', pageNo: '18', targetId: 'rpt-ch5' },
  { number: '5.2', name: 'AY 2026–27 Deadline Status Breakdown', pageNo: '19', targetId: 'rpt-ch5-p2' },
  { number: '5.3', name: 'Maximum Annual Support — Top 8 Schemes', pageNo: '19', targetId: 'rpt-ch5-p2' },
  { number: '5.4', name: 'Matched Schemes by Portal for Three Sample Students', pageNo: '20', targetId: 'rpt-ch5-p3' },
];

export const REPORT_LIST_OF_TABLES: ListEntry[] = [
  { number: '2.1', name: 'Summary of Existing Government Portals & Verification Systems', pageNo: '6', targetId: 'rpt-ch2-p3' },
  { number: '2.2', name: 'Research Gap and Positioning of SchemeMatch', pageNo: '7', targetId: 'rpt-ch2-p4' },
  { number: '3.1', name: 'Student Profile Details Used for Matching (9 Inputs)', pageNo: '9', targetId: 'rpt-ch3-p2' },
  { number: '3.2', name: 'Plain-English Summary of All 9 Eligibility Checks', pageNo: '10', targetId: 'rpt-ch3-p3' },
  { number: '3.3', name: 'How Deadlines Are Grouped & Sorted', pageNo: '11', targetId: 'rpt-ch3-p4' },
  { number: '4.1', name: 'Sample Rule Check Breakdown (SSP SC Post-Matric)', pageNo: '15', targetId: 'rpt-ch4-p3' },
  { number: '4.2', name: 'Automated Quality Check Summary (20 Checks)', pageNo: '16', targetId: 'rpt-ch4-p4' },
  { number: '4.3', name: 'Desktop, Mobile & Language Verification Matrix', pageNo: '16', targetId: 'rpt-ch4-p4' },
  { number: '4.4', name: 'Software Requirements Specification', pageNo: '17', targetId: 'rpt-ch4-p5' },
  { number: '4.5', name: 'Hardware Requirements Specification', pageNo: '17', targetId: 'rpt-ch4-p5' },
  { number: '5.1', name: 'Dataset Coverage & Verification Summary (AY 2026–27)', pageNo: '18', targetId: 'rpt-ch5' },
  { number: '5.2', name: 'Evaluation Results for Three Sample Student Profiles', pageNo: '20', targetId: 'rpt-ch5-p3' },
  { number: '5.3', name: 'Feature Comparison Against Individual Government Portals', pageNo: '21', targetId: 'rpt-ch5-p4' },
  { number: 'A.1', name: 'Complete AY 2026–27 Verified Scheme Directory (Schemes 1–20)', pageNo: '25–26', targetId: 'rpt-app-a', isAppendix: true },
  { number: 'B.1', name: 'Unique Verification Document Registry (All 14 Records)', pageNo: '27', targetId: 'rpt-app-b', isAppendix: true },
];
