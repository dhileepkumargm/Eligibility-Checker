import React from 'react';
import {
  BROWSER_QA_ROWS,
  HARDWARE_REQUIREMENTS,
  LITERATURE_COMPARISON_ROWS,
  LITERATURE_SYSTEMS_ROWS,
  PORTAL_COMPARISON_ROWS,
  PROJECT_TIMELINE_ROWS,
  REPORT_REFERENCES,
  SDG_MAPPING_ROWS,
  SOFTWARE_REQUIREMENTS,
  STUDENT_PROFILE_SCHEMA_ROWS,
  TEST_SUITE_ROWS,
  type ReportMetadata,
} from '../data/reportTemplate';
import { computeRealReportMetrics } from '../utils/reportPagination';
import { formatInr } from '../utils/matching';
import type { ReportPageDescriptor } from './ReportDocument';
import {
  AppScreenshotsGallery,
  BenefitRangeChart,
  ComponentArchitectureDiagram,
  DeadlineStatusChart,
  DocumentReadinessFlowDiagram,
  IncomeBandChart,
  PortalDistributionChart,
  PresetMatchesChart,
  ProjectTimelineGanttChart,
  RuleEvaluationFlowDiagram,
  SystemBlockDiagram,
} from './ReportDiagrams';
import {
  CitChapterHeading,
  CitDoubleBodyPage,
  CitSectionHeading,
  CitSubHeading,
} from './ReportCitSheets';

export function getCitPartBPageDescriptors(): ReportPageDescriptor[] {
  return [
    { id: 'cit-ch1', label: 'p.1', shortTitle: 'Ch 1: Introduction', group: 'body' },
    { id: 'cit-ch1-p2', label: 'p.2', shortTitle: '1.3 Objectives & Scope', group: 'body' },
    { id: 'cit-ch2', label: 'p.3', shortTitle: 'Ch 2: Literature Review', group: 'body' },
    { id: 'cit-ch2-p2', label: 'p.4', shortTitle: '2.2 Gaps & Tables 2.1–2.2', group: 'body' },
    { id: 'cit-ch2-p3', label: 'p.5', shortTitle: '2.3 Baseline Data & Findings', group: 'body' },
    { id: 'cit-ch3', label: 'p.6', shortTitle: 'Ch 3: Requirements & Inputs', group: 'body' },
    { id: 'cit-ch3-p2', label: 'p.7', shortTitle: '3.2 Feasibility & Gantt Plan', group: 'body' },
    { id: 'cit-ch4', label: 'p.8', shortTitle: 'Ch 4: Design & Overview', group: 'body' },
    { id: 'cit-ch4-p2', label: 'p.9', shortTitle: '4.1.2 Rules & Income Chart', group: 'body' },
    { id: 'cit-ch4-p3', label: 'p.10', shortTitle: '4.2 Flow & Architecture', group: 'body' },
    { id: 'cit-ch4-p4', label: 'p.11', shortTitle: '4.3 Tools & Specifications', group: 'body' },
    { id: 'cit-ch5', label: 'p.12', shortTitle: 'Ch 5: Build & Modules', group: 'body' },
    { id: 'cit-ch5-p2', label: 'p.13', shortTitle: '5.2 App Screenshots (5.1–5.5)', group: 'body' },
    { id: 'cit-ch5-p3', label: 'p.14', shortTitle: '5.3 Testing & Quality Checks', group: 'body' },
    { id: 'cit-ch6', label: 'p.15', shortTitle: 'Ch 6: Results & Fig 6.1', group: 'body' },
    { id: 'cit-ch6-p2', label: 'p.16', shortTitle: '6.1.2 Deadlines & Benefits', group: 'body' },
    { id: 'cit-ch6-p3', label: 'p.17', shortTitle: '6.1.3 Sample Profiles & Fig 6.4', group: 'body' },
    { id: 'cit-ch6-p4', label: 'p.18', shortTitle: '6.2 Community Benefits', group: 'body' },
    { id: 'cit-ch6-p5', label: 'p.19', shortTitle: '6.3 Sustainability & 6.4 SDG', group: 'body' },
    { id: 'cit-ch7', label: 'p.20', shortTitle: 'Ch 7: Conclusion & Future', group: 'body' },
    { id: 'cit-refs', label: 'p.21', shortTitle: 'References [1]–[10]', group: 'body' },
    { id: 'cit-refs-p2', label: 'p.22', shortTitle: 'References [11]–[20]', group: 'body' },
    { id: 'cit-sdg', label: 'p.23', shortTitle: 'SDG Mapping Table', group: 'body' },
    { id: 'cit-app1a', label: 'p.24', shortTitle: 'Appendix – I (Paper / Patent)', group: 'body' },
    { id: 'cit-app1c', label: 'p.25', shortTitle: 'Appendix – I (Project Summary)', group: 'body' },
    { id: 'cit-app2', label: 'p.26', shortTitle: 'Appendix – II (DrillBit Report)', group: 'body' },
    { id: 'cit-app3', label: 'p.27', shortTitle: 'Appendix – III (Certificate)', group: 'body' },
  ];
}

interface ReportCitPartBProps {
  meta: ReportMetadata;
  isHidden: (id: string) => boolean;
}

export const ReportCitPartB: React.FC<ReportCitPartBProps> = ({ meta, isHidden }) => {
  const metrics = computeRealReportMetrics();

  return (
    <>
      {/* ================= PAGE 1: CHAPTER 1 INTRO ================= */}
      <CitDoubleBodyPage id="cit-ch1" pageNo={1} meta={meta} hiddenInSingle={isHidden('cit-ch1')}>
        <CitChapterHeading number={1} title="INTRODUCTION" />

        <CitSectionHeading code="1.1" title="Background and Context of the Project" className="mt-1.5" />
        <p>
          Every year, students in Karnataka and across India apply for scholarships through
          several separate government websites. The main portals include the Karnataka State
          Scholarship Portal (SSP), the National Scholarship Portal (NSP), Seva Sindhu, the
          Karnataka Labour Welfare Board (KLWB), and the Construction Workers Welfare Board
          (KBOCWWB).
        </p>
        <p>
          For Academic Year 2026–27, eligibility depends on nine everyday details: education level,
          social category, family income band, gender, hostel or day-scholar stay, home state,
          previous marks, disability status (UDID 40%+), and parent occupation. Small differences—such
          as ₹2.5 Lakh versus ₹8.0 Lakh income limits or hosteller versus day-scholar rates—decide
          which schemes a student can receive.
        </p>
        <p>
          Language also creates a barrier. Most official circulars and guides are written in long
          English sentences, which makes it hard for Kannada-speaking families and first-time
          students to check rules before deadlines close.
        </p>

        <CitSectionHeading code="1.2" title="Problem Identification and Need for the Project" className="mt-2.5" />
        <p>Students commonly miss financial support for four simple reasons:</p>
        <ul className="list-disc pl-6 space-y-1 text-[10.4pt] leading-[1.48]">
          <li>
            <strong>Different Closing Dates:</strong> SSP departments close at different times
            (OBC/Disability closed Nov 30, 2026; Minority Dec 30, 2026; ST/DTE/Collegiate Dec 31,
            2026; SC Social Welfare Jan 31, 2027).
          </li>
          <li>
            <strong>Missing Documents:</strong> Many forms get delayed without a 15-digit RD
            certificate, Kutumba ID, or NPCI Aadhaar-bank seeding.
          </li>
          <li>
            <strong>Unclear NSP Rules:</strong> Central NSP requires 14-digit Aadhaar-based
            One-Time Registration (OTR) and allows one merit scheme alongside welfare schemes.
          </li>
          <li>
            <strong>Privacy Concerns:</strong> Many private websites ask for phone numbers, logins,
            or Aadhaar uploads just to show basic eligibility.
          </li>
        </ul>
        <p className="mt-2">
          SchemeMatch addresses these problems with a free, no-login, English and Kannada web app
          that checks official rules inside the user&apos;s browser and links directly to genuine
          government (.gov.in) portals.
        </p>
      </CitDoubleBodyPage>

      {/* ================= PAGE 2: CHAPTER 1 CONT. ================= */}
      <CitDoubleBodyPage id="cit-ch1-p2" pageNo={2} meta={meta} hiddenInSingle={isHidden('cit-ch1-p2')}>
        <CitSectionHeading code="1.3" title="Project Objectives" className="mt-0" />
        <p>
          The primary objective of <strong>SchemeMatch</strong> is to deliver a deterministic,
          bilingual, privacy-preserving scholarship and welfare scheme eligibility checker tailored to
          Karnataka and Central Indian students for Academic Year 2026–27. Specifically, this
          community project aims to:
        </p>
        <ol className="list-decimal pl-6 space-y-1.5">
          <li>
            Consolidate <strong>{metrics.totalSchemes} verified schemes</strong> across Karnataka
            SSP ({metrics.portalCounts['Karnataka SSP']}), Central NSP (
            {metrics.portalCounts['National Portal (NSP)']}), and Seva Sindhu / Welfare Boards (
            {metrics.portalCounts['Seva Sindhu / Welfare']}) into a single structured rule dataset.
          </li>
          <li>
            Implement a transparent, client-side predicate engine mapping nine student inputs to
            exact match and mismatch reasons without server-side accounts, tracking, or PII uploads.
          </li>
          <li>
            Provide complete <strong>English and Kannada (ಕನ್ನಡ)</strong> UI and content parity
            across every form input, scheme card, deadline warning, document checklist, academic
            guide, and footer information page.
          </li>
          <li>
            Surface active versus Phase-1 closed deadline sorting alongside AY 2026–27 NSP OTR and
            stacking guidance.
          </li>
          <li>
            Integrate a saved <strong>{metrics.totalUniqueDocs}-item document readiness
            checklist</strong> stored privately in the browser, shareable profile links, and A4
            print-ready summary sheets.
          </li>
          <li>
            Verify matching accuracy through 20 automated quality checks and browser checks across
            both desktop and mobile screens.
          </li>
        </ol>

        <CitSectionHeading code="1.4" title="Scope and Expected Outcomes" className="mt-5" />
        <p>
          <strong>Scope:</strong> SchemeMatch functions purely as an indicative, client-side
          discovery and readiness aid. It does not accept scholarship applications, collect Aadhaar
          numbers, or guarantee fund sanction; final eligibility and payout are determined solely by
          the respective government portal and verification officer.
        </p>
        <p>
          <strong>Expected Outcomes:</strong>
        </p>
        <ul className="list-disc pl-6 space-y-1">
          <li>
            Reduced search friction for Pre-Matric, PUC, Diploma, UG, and PG learners evaluating
            overlapping state and central aid in under two minutes.
          </li>
          <li>
            Higher application readiness through synchronized tracking of critical certificates
            (Aadhaar, RD 15-digit Caste/Income, Kutumba ID, NSP OTR, NPCI Mapper, UDID, Labour
            Card, Bonafide e-Attestation).
          </li>
          <li>
            Zero-infrastructure hosting capability requiring only static files with offline matching
            after initial page load.
          </li>
          <li>
            Direct alignment with <strong>UN Sustainable Development Goal 4 (Quality Education)</strong>,
            reinforced by SDG 1, SDG 9, SDG 10, and SDG 16 contributions documented in Chapter 6.
          </li>
        </ul>
      </CitDoubleBodyPage>

      {/* ================= PAGE 3: CHAPTER 2 INTRO ================= */}
      <CitDoubleBodyPage id="cit-ch2" pageNo={3} meta={meta} hiddenInSingle={isHidden('cit-ch2')}>
        <CitChapterHeading number={2} title="LITERATURE REVIEW AND BASELINE STUDY" />

        <CitSectionHeading code="2.1" title="Review of Existing Studies and Solutions" />
        <p>
          Public scholarship delivery in India has transitioned toward India Stack digital public
          infrastructure built around Aadhaar authentication, digital document registries, and
          Direct Benefit Transfer (DBT) settlement [20]. Existing official platforms serve essential
          legal and disbursement roles, yet each operates within a distinct administrative boundary:
        </p>
        <p>
          <strong>Karnataka State Scholarship Portal (SSP):</strong> Operated jointly by the
          Departments of Social Welfare, Tribal Welfare, Backward Classes Welfare, Minority Welfare,
          Collegiate Education, Technical Education (DTE), and affiliated boards, SSP links citizen
          records against NadaKacheri Revenue Department (RD) certificates and the Kutumba family
          registry [1], [6], [7], [8], [9]. While authoritative for Karnataka residents, separate
          departments publish staggered deadlines across independent circulars.
        </p>
        <p>
          <strong>National Scholarship Portal (NSP):</strong> Administered by MeitY, NSP aggregates
          central ministry scholarships and AICTE technical schemes (Pragati, Saksham, and Swanath)
          [2], [3]. For AY 2026–27, NSP mandates Aadhaar-based 14-digit One-Time Registration (OTR)
          and explicitly supports combining one merit-based scheme with one or more welfare-based
          schemes—rules rarely communicated clearly on state portals.
        </p>
        <p>
          <strong>Seva Sindhu &amp; Labour Welfare Boards:</strong> Karnataka&apos;s Seva Sindhu
          portal delivers citizen welfare guarantees such as Gruha Lakshmi and Yuva Nidhi [4], while
          KLWB and KBOCWWB manage educational assistance for registered organized-sector and
          construction workers&apos; children [5], [10]. Because these programs live on separate
          sub-domains, diploma and engineering students whose parents hold labour cards frequently
          overlook them entirely.
        </p>
        <p>
          <strong>Verification Registries &amp; Accessibility Standards:</strong> Official identity
          and document prerequisites depend on UIDAI/NPCI Aadhaar-bank seeding [11], DEPwD Unique
          Disability ID (UDID) cards [12], and NadaKacheri RD numbers [6]. Meanwhile, W3C WCAG 2.2
          contrast and semantic standards [14] and Noto Sans Kannada typography [18] establish the
          baseline for inclusive bilingual civic interfaces.
        </p>
      </CitDoubleBodyPage>

      {/* ================= PAGE 4: CHAPTER 2 TABLES ================= */}
      <CitDoubleBodyPage id="cit-ch2-p2" pageNo={4} meta={meta} hiddenInSingle={isHidden('cit-ch2-p2')}>
        <CitSectionHeading code="2.2" title="Identification of Gaps and Limitations" className="mt-0" />
        <p>
          A structured audit of the five official ecosystem portals reveals that while verification
          infrastructure is mature, cross-portal eligibility discovery remains fragmented. Tables 2.1
          and 2.2 synthesize each existing system&apos;s capability, primary limitation, and how
          SchemeMatch addresses the identified gap.
        </p>

        <div className="text-[9.2pt] font-bold text-center mt-1 mb-1">
          Table 2.1: Summary of Existing Government Portals &amp; Verification Systems
        </div>
        <table className="report-table report-table-compact mb-3">
          <thead>
            <tr>
              <th>System / Portal</th>
              <th>Authority / Type</th>
              <th>Key Strengths</th>
              <th>Observed Gap</th>
              <th>Ref.</th>
            </tr>
          </thead>
          <tbody>
            {LITERATURE_SYSTEMS_ROWS.map((row) => (
              <tr key={row[0]}>
                <td className="font-bold">{row[0]}</td>
                <td>{row[1]}</td>
                <td>{row[2]}</td>
                <td>{row[3]}</td>
                <td className="whitespace-nowrap">{row[4]}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="text-[9.2pt] font-bold text-center mt-2 mb-1.5">
          Table 2.2: Research Gap and Positioning of SchemeMatch
        </div>
        <table className="report-table report-table-compact">
          <thead>
            <tr>
              <th>Approach</th>
              <th>Primary Capability</th>
              <th>Key Limitation</th>
              <th>SchemeMatch Positioning</th>
              <th>Ref.</th>
            </tr>
          </thead>
          <tbody>
            {LITERATURE_COMPARISON_ROWS.map((row) => (
              <tr key={row[0]}>
                <td className="font-bold">{row[0]}</td>
                <td>{row[1]}</td>
                <td>{row[2]}</td>
                <td>{row[3]}</td>
                <td className="whitespace-nowrap">{row[4]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </CitDoubleBodyPage>

      {/* ================= PAGE 5: CHAPTER 2 BASELINE ================= */}
      <CitDoubleBodyPage id="cit-ch2-p3" pageNo={5} meta={meta} hiddenInSingle={isHidden('cit-ch2-p3')}>
        <CitSectionHeading code="2.3" title="Baseline Data Collection and Analysis" className="mt-0" />
        <p>
          All scheme parameters encoded in SchemeMatch were collected exclusively from official
          Government of Karnataka and Government of India notifications active during Academic Year
          2026–27 (no synthetic survey metrics or unverified blog claims were introduced). Our
          baseline snapshot (reference date December 18, 2026) documents the following live portal
          schedule realities:
        </p>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>
            <strong>SSP Minority Welfare Department:</strong> Active post-matric application window
            listed through <strong>December 30, 2026</strong>.
          </li>
          <li>
            <strong>SSP Tribal Welfare (ST), DTE, Collegiate Education &amp; Brahmin Board:</strong>{' '}
            Active post-matric deadlines listed through <strong>December 31, 2026</strong>.
          </li>
          <li>
            <strong>SSP Social Welfare (SC) &amp; Arya Vysya Corporation:</strong> Extended window
            open through <strong>January 31, 2027</strong>.
          </li>
          <li>
            <strong>SSP Backward Classes Welfare (Vidyasiri) &amp; Disability Welfare:</strong>{' '}
            Phase-1 window closed on <strong>November 30, 2026</strong>; baseline advisories instruct
            students to monitor the SSP portal for official extension orders.
          </li>
          <li>
            <strong>Central NSP &amp; AICTE Schemes:</strong> Verified rules capture Aadhaar-based
            OTR requirements, income cutoffs (up to ₹8.0 Lakh for Pragati/Saksham), and merit-plus-
            welfare stacking policies.
          </li>
        </ul>

        <CitSectionHeading code="2.4" title="Key Findings" className="mt-5" />
        <p>
          Three core insights from the baseline study directly shaped SchemeMatch&apos;s software
          architecture:
        </p>
        <ol className="list-decimal pl-6 space-y-1.5">
          <li>
            <strong>Rule Transparency Beats Black-Box Recommendations:</strong> Students need to see
            both <em>why</em> a scheme matched (e.g., income band ≤ ceiling, Karnataka domicile met)
            and <em>why</em> excluded schemes did not match, preventing misplaced expectations.
          </li>
          <li>
            <strong>Document Preparation Precedes Portal Login:</strong> Across all{' '}
            {metrics.totalSchemes} schemes, exactly {metrics.totalUniqueDocs} unique document types
            recur. Consolidating them into a checklist reduces last-minute rejection risk.
          </li>
          <li>
            <strong>Zero-Trust Client Execution Builds Confidence:</strong> Keeping eligibility
            logic 100% browser-local guarantees zero collection of sensitive caste, income, or
            disability attributes on third-party servers.
          </li>
        </ol>
      </CitDoubleBodyPage>

      {/* ================= PAGE 6: CHAPTER 3 REQUIREMENTS ================= */}
      <CitDoubleBodyPage id="cit-ch3" pageNo={6} meta={meta} hiddenInSingle={isHidden('cit-ch3')}>
        <CitChapterHeading number={3} title="REQUIREMENTS AND FEASIBILITY ANALYSIS" />

        <CitSectionHeading code="3.1" title="Stakeholder Requirements" />
        <p>
          Primary stakeholders for SchemeMatch include Karnataka Pre-Matric, PUC, Diploma, UG, and
          PG students, parents reviewing options in Kannada, faculty mentors advising scholarship
          applicants, and college e-Attestation desks checking readiness before portal submission.
          Functional requirements are summarized as follows:
        </p>
        <ul className="list-disc pl-6 space-y-1">
          <li>Accept nine structured student profile inputs without login or free-text PII.</li>
          <li>Deterministically evaluate all {metrics.totalSchemes} verified schemes instantaneously.</li>
          <li>Display transparent match/mismatch criteria, annual estimates, and official links.</li>
          <li>Sort active deadlines ahead of rolling and Phase-1 closed schemes.</li>
          <li>Persist checked documents across reloads and enable URL query sharing.</li>
          <li>Switch cleanly between English and Kannada (ಕನ್ನಡ) across every screen and print view.</li>
        </ul>

        <div className="text-[9.2pt] font-bold text-center mt-4 mb-1">
          Table 3.1: Student Profile Details Used for Matching (9 Inputs)
        </div>
        <table className="report-table text-[8.4pt] leading-[1.36]">
          <thead>
            <tr>
              <th>Student Detail</th>
              <th>Input Type</th>
              <th>Available Choices</th>
              <th>How It Is Used</th>
            </tr>
          </thead>
          <tbody>
            {STUDENT_PROFILE_SCHEMA_ROWS.map((row) => (
              <tr key={row[0]}>
                <td className="font-bold">{row[0]}</td>
                <td>{row[1]}</td>
                <td>{row[2]}</td>
                <td>{row[3]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </CitDoubleBodyPage>

      {/* ================= PAGE 7: CHAPTER 3 FEASIBILITY & TIMELINE ================= */}
      <CitDoubleBodyPage id="cit-ch3-p2" pageNo={7} meta={meta} hiddenInSingle={isHidden('cit-ch3-p2')}>
        <CitSectionHeading code="3.2" title="Technical, Operational and Social Feasibility" className="mt-0" />
        <p className="text-[10.4pt] leading-[1.48] mb-1.5">
          <strong>Technical Feasibility:</strong> Checking all {metrics.totalSchemes} schemes
          against 9 simple choices happens instantly on any phone or laptop browser with zero
          backend servers or paid services.
        </p>
        <p className="text-[10.4pt] leading-[1.48] mb-1.5">
          <strong>Operational Feasibility:</strong> With no login needed, students can open
          SchemeMatch in college labs or on a shared family phone. Saved ticks stay privately in
          that browser and can be cleared anytime.
        </p>
        <p className="text-[10.4pt] leading-[1.48] mb-1.5">
          <strong>Social Feasibility:</strong> English and Kannada support helps rural families read
          every rule clearly and sends applicants strictly to official (.gov.in) portals.
        </p>

        <CitSectionHeading code="3.3" title="Project Planning and Timeline" className="mt-2" />
        <p className="text-[10.2pt] leading-[1.44] mb-1.5">
          The work for Community Project ({meta.courseCode || '1BCP308'}) followed six phases over
          12 weeks (Figure 3.1 and Table 3.2).
        </p>

        <div className="my-1.5 max-w-[92%] mx-auto">
          <ProjectTimelineGanttChart />
          <div className="text-[8.6pt] font-bold text-center mt-0.5">
            Fig. 3.1: 12-Week Community Project Plan (Gantt Chart)
          </div>
        </div>

        <div className="text-[8.8pt] font-bold text-center mt-1.5 mb-1">
          Table 3.2: Project Planning and 12-Week Timeline Summary
        </div>
        <table className="report-table text-[7.9pt] leading-[1.28] [&_th]:py-1 [&_th]:px-1.5 [&_td]:py-1 [&_td]:px-1.5">
          <thead>
            <tr>
              <th className="w-[100px]">Phase</th>
              <th className="w-[162px]">Milestone</th>
              <th>Key Activities</th>
            </tr>
          </thead>
          <tbody>
            {PROJECT_TIMELINE_ROWS.map((row) => (
              <tr key={row[0]}>
                <td className="font-bold whitespace-nowrap">{row[0]}</td>
                <td className="font-semibold">{row[1]}</td>
                <td>{row[2]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </CitDoubleBodyPage>

      {/* ================= PAGE 8: CHAPTER 4 DESIGN & BLOCK DIAGRAM ================= */}
      <CitDoubleBodyPage id="cit-ch4" pageNo={8} meta={meta} hiddenInSingle={isHidden('cit-ch4')}>
        <CitChapterHeading number={4} title="SYSTEM DESIGN AND METHODOLOGY" />

        <CitSectionHeading code="4.1" title="Methodology" />
        <p>
          SchemeMatch follows a simple, step-by-step design that runs entirely inside the user&apos;s
          browser (Figure 4.1). Every time a student changes any of the nine options on the form, the
          application immediately re-checks all {metrics.totalSchemes} schemes, puts closing-soon
          deadlines first, updates the summary numbers, and refreshes the document checklist.
        </p>

        <div className="my-3.5">
          <SystemBlockDiagram />
          <div className="text-[9pt] font-bold text-center mt-1.5">
            Fig. 4.1: SchemeMatch System Overview Diagram
          </div>
        </div>

        <CitSubHeading code="4.1.1" title="Key Design Principles" />
        <p>
          To keep the application trustworthy and easy for first-time students and parents to use,
          four simple principles guided the design:
        </p>
        <ol className="list-decimal pl-6 space-y-1.5 text-[10.4pt]">
          <li>
            <strong>No Login or Uploads:</strong> Students never enter names, Aadhaar numbers, or
            phone numbers. Nothing is sent to any external server.
          </li>
          <li>
            <strong>Clear Yes / No Reasons:</strong> Every scheme card explains in plain English and
            Kannada why a student matches or misses a rule.
          </li>
          <li>
            <strong>Safe Income Limits:</strong> When a student picks a range such as ₹2.5L–₹5.0L,
            schemes strictly limited to ₹2.5L are marked as exceeding the limit so students are not
            misled.
          </li>
          <li>
            <strong>Ready for Official Portals:</strong> Each matched card links directly to the
            real government website and lists the exact documents needed before applying.
          </li>
        </ol>
      </CitDoubleBodyPage>

      {/* ================= PAGE 9: CHAPTER 4 RULES TABLE & INCOME CHART ================= */}
      <CitDoubleBodyPage id="cit-ch4-p2" pageNo={9} meta={meta} hiddenInSingle={isHidden('cit-ch4-p2')}>
        <CitSubHeading code="4.1.2" title="Plain-English Summary of Eligibility Checks" className="mt-0" />
        <p>
          Instead of hiding complex rules behind confusing labels, SchemeMatch checks every scheme
          using nine straightforward everyday questions (Table 4.1). A scheme is shown under
          &ldquo;Matched&rdquo; only when all required checks pass together.
        </p>

        <div className="text-[9.6pt] font-bold text-center mt-2.5 mb-1.5">
          Table 4.1: Plain-English Summary of All 9 Eligibility Checks
        </div>
        <table className="report-table text-[8.9pt] leading-[1.35] mb-3.5 [&_th]:py-1.5 [&_td]:py-1.5">
          <thead>
            <tr>
              <th className="w-[125px]">Check Name</th>
              <th>Simple Question Asked</th>
              <th className="w-[155px]">Example Result Shown</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-bold">1. Education Level</td>
              <td>Is the student studying in an eligible class or course?</td>
              <td>UG / B.E. eligible</td>
            </tr>
            <tr>
              <td className="font-bold">2. Social Category</td>
              <td>Does the student belong to the listed category group?</td>
              <td>OBC / SC / ST / Minority</td>
            </tr>
            <tr>
              <td className="font-bold">3. Family Income</td>
              <td>Is the selected income range within the scheme limit?</td>
              <td>Within ₹2.5L limit</td>
            </tr>
            <tr>
              <td className="font-bold">4. Gender</td>
              <td>Is the scheme open to all or only girl students?</td>
              <td>Open to girl students</td>
            </tr>
            <tr>
              <td className="font-bold">5. Stay Type</td>
              <td>Does the scheme require hostel stay or day-scholar status?</td>
              <td>Hosteller stipend applied</td>
            </tr>
            <tr>
              <td className="font-bold">6. Home State</td>
              <td>Is it only for Karnataka residents or all Indian students?</td>
              <td>Karnataka domicile met</td>
            </tr>
            <tr>
              <td className="font-bold">7. Previous Marks</td>
              <td>Does the student meet any minimum marks requirement?</td>
              <td>60%+ merit satisfied</td>
            </tr>
            <tr>
              <td className="font-bold">8. Disability (PwD)</td>
              <td>If reserved for PwD, is 40%+ UDID status selected?</td>
              <td>UDID 40%+ required</td>
            </tr>
            <tr>
              <td className="font-bold">9. Parent Work</td>
              <td>If for worker families, is construction or labour selected?</td>
              <td>Labour card required</td>
            </tr>
          </tbody>
        </table>

        <div className="my-2.5">
          <IncomeBandChart />
          <div className="text-[9.2pt] font-bold text-center mt-1.5">
            Fig. 4.2: Family Income Bands &amp; Major Scholarship Limits
          </div>
        </div>
        <p className="text-[10.2pt] mt-2">
          Figure 4.2 shows how the five family income bands compare against the two most common
          official limits: ₹2.5 Lakh for major Karnataka SSP schemes and ₹8.0 Lakh for AICTE
          central schemes.
        </p>
      </CitDoubleBodyPage>

      {/* ================= PAGE 10: CHAPTER 4 ARCHITECTURE DIAGRAMS ================= */}
      <CitDoubleBodyPage id="cit-ch4-p3" pageNo={10} meta={meta} hiddenInSingle={isHidden('cit-ch4-p3')}>
        <CitSectionHeading code="4.2" title="System Architecture & Flow Diagrams" className="mt-0" />
        <p>
          Figure 4.3 shows how each scheme passes one by one through the five simple rule steps.
          Even if a step does not match, the app saves the reason so students can inspect all 20
          schemes honestly.
        </p>

        <div className="my-2.5">
          <RuleEvaluationFlowDiagram />
          <div className="text-[9pt] font-bold text-center mt-1">
            Fig. 4.3: Step-by-Step Eligibility Check Flow Diagram
          </div>
        </div>

        <p className="mt-2">
          The website is neatly organized into four clear sections—Header &amp; Footer, Eligibility
          Checker, Academic Guides, and Printable Summary—all reading from one shared offline list
          of schemes and documents (Figure 4.4).
        </p>

        <div className="my-2.5">
          <ComponentArchitectureDiagram />
          <div className="text-[9pt] font-bold text-center mt-1">
            Fig. 4.4: Simple Building Blocks of the Web Application
          </div>
        </div>
      </CitDoubleBodyPage>

      {/* ================= PAGE 11: CHAPTER 4 TOOLS & SPECS ================= */}
      <CitDoubleBodyPage id="cit-ch4-p4" pageNo={11} meta={meta} hiddenInSingle={isHidden('cit-ch4-p4')}>
        <CitSectionHeading code="4.3" title="Tools, Technologies and Resources Used" className="mt-0" />
        <p>
          SchemeMatch relies exclusively on open, standards-based web technologies with zero
          paid services or backend dependencies. Tables 4.2 and 4.3 summarize the software and
          minimum device requirements.
        </p>

        <div className="text-[9.6pt] font-bold text-center mt-3 mb-1.5">
          Table 4.2: Software Requirements Specification
        </div>
        <table className="report-table text-[9.3pt] leading-[1.44] mb-5 [&_th]:py-2 [&_td]:py-2">
          <thead>
            <tr>
              <th className="w-[155px]">Component</th>
              <th>Specification / Technology</th>
            </tr>
          </thead>
          <tbody>
            {SOFTWARE_REQUIREMENTS.map((row) => (
              <tr key={row[0]}>
                <td className="font-bold">{row[0]}</td>
                <td>{row[1]}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="text-[9.6pt] font-bold text-center mt-4 mb-1.5">
          Table 4.3: Hardware Requirements Specification
        </div>
        <table className="report-table text-[9.3pt] leading-[1.44] mb-4 [&_th]:py-2 [&_td]:py-2">
          <thead>
            <tr>
              <th className="w-[155px]">Component</th>
              <th>Minimum Client Requirement</th>
            </tr>
          </thead>
          <tbody>
            {HARDWARE_REQUIREMENTS.map((row) => (
              <tr key={row[0]}>
                <td className="font-bold">{row[0]}</td>
                <td>{row[1]}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <p className="text-[10.4pt] mt-1">
          Because the entire app runs inside a normal web browser with zero server fees, colleges
          and student clubs can share it directly as a free static website or open it on campus lab
          systems without special installation.
        </p>
      </CitDoubleBodyPage>

      {/* ================= PAGE 12: CHAPTER 5 EXECUTION & MODULES ================= */}
      <CitDoubleBodyPage id="cit-ch5" pageNo={12} meta={meta} hiddenInSingle={isHidden('cit-ch5')}>
        <CitChapterHeading number={5} title="IMPLEMENTATION / DEVELOPMENT" />

        <CitSectionHeading code="5.1" title="Execution & Application Modules" />
        <p>
          SchemeMatch was built in small, clear modules so every part is easy to understand, test,
          and update when new government scholarship circulars arrive. Table 5.1 summarizes the main
          parts of the application.
        </p>

        <div className="text-[9.6pt] font-bold text-center mt-2.5 mb-1.5">
          Table 5.1: Main Modules of the SchemeMatch Application
        </div>
        <table className="report-table text-[9.3pt] leading-[1.42] mb-4 [&_th]:py-1.5 [&_td]:py-1.5">
          <thead>
            <tr>
              <th className="w-[155px]">Module</th>
              <th>What It Does for Students</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-bold">Scheme Directory</td>
              <td>Stores 20 verified AY 2026–27 schemes with official links, dates, and support amounts.</td>
            </tr>
            <tr>
              <td className="font-bold">Document List</td>
              <td>Tracks 14 common verification papers such as Aadhaar, RD certificate, Kutumba ID, and NPCI seeding.</td>
            </tr>
            <tr>
              <td className="font-bold">Bilingual Text</td>
              <td>Provides paired English and Kannada (ಕನ್ನಡ) wording for every screen, button, and guide.</td>
            </tr>
            <tr>
              <td className="font-bold">Eligibility Checker</td>
              <td>Takes 9 student choices, checks every rule clearly, and highlights urgent deadlines first.</td>
            </tr>
            <tr>
              <td className="font-bold">Academic Guides</td>
              <td>Lists AY 2026–27 SSP department deadlines, Phase-1 closed notices, and NSP OTR tips.</td>
            </tr>
            <tr>
              <td className="font-bold">Print &amp; Share View</td>
              <td>Creates a clean A4 summary checklist and a shareable link with no personal data stored online.</td>
            </tr>
          </tbody>
        </table>

        <CitSubHeading code="5.1.1" title="5-Step Student Journey" />
        <div className="my-2.5">
          <DocumentReadinessFlowDiagram />
        </div>

        <ol className="list-decimal pl-6 space-y-1.5 text-[10.4pt] mt-3">
          <li><strong>Step 1 — Collect Official Circulars:</strong> Gathered AY 2026–27 rules from SSP, NSP, Seva Sindhu, KLWB, and KBOCWWB.</li>
          <li><strong>Step 2 — Build Matching &amp; Bilingual Screens:</strong> Created instant checking with English and Kannada toggle.</li>
          <li><strong>Step 3 — Add Checklists &amp; Print View:</strong> Added saved ticks, urgent deadline badges, and A4 student summaries.</li>
          <li><strong>Step 4 — Test &amp; Refine:</strong> Ran 20 automated checks and verified desktop and mobile layouts cleanly.</li>
        </ol>
      </CitDoubleBodyPage>

      {/* ================= PAGE 13: CHAPTER 5 APP SCREENSHOTS (5.1 - 5.5) ================= */}
      <CitDoubleBodyPage id="cit-ch5-p2" pageNo={13} meta={meta} hiddenInSingle={isHidden('cit-ch5-p2')}>
        <CitSectionHeading code="5.2" title="Application Screens (Figures 5.1–5.5)" className="mt-0" />
        <p className="mb-3">
          Figures 5.1 to 5.5 show real screenshots captured from the working SchemeMatch web
          application on desktop and mobile devices. Every screen uses clean spacing, high contrast,
          and simple language so students and parents can find eligible aid effortlessly.
        </p>

        <AppScreenshotsGallery captionPrefix="Fig. 5." startIndex={1} />

        <p className="mt-3 text-[9.8pt] leading-[1.5]">
          In Figure 5.1, students choose nine simple profile options or pick a sample student to
          explore immediately. Figure 5.2 displays the summary counters, portal filters, and clear
          scheme cards with &ldquo;Why You Match&rdquo; ticks. Figure 5.3 confirms full Kannada
          language readability, Figure 5.4 presents the AY 2026–27 SSP deadline table, and Figure
          5.5 demonstrates comfortable one-hand scrolling on a mobile phone.
        </p>
      </CitDoubleBodyPage>

      {/* ================= PAGE 14: CHAPTER 5 DEPLOYMENT & QA ================= */}
      <CitDoubleBodyPage id="cit-ch5-p3" pageNo={14} meta={meta} hiddenInSingle={isHidden('cit-ch5-p3')}>
        <CitSectionHeading code="5.3" title="Demonstration, Testing & Quality Checks" className="mt-0" />
        <p>
          SchemeMatch runs as a lightweight web application with no server database, making it easy
          to open on college lab computers, home laptops, and student smartphones. Three built-in
          sample student profiles allow mentors to demonstrate matching differences without entering
          anyone&apos;s real details.
        </p>
        <p>
          Automated quality checks verify scheme rules, income boundaries, deadlines, bilingual
          text, and report layouts (Table 5.2). Separate browser checks confirm clean layout across
          desktop and mobile screen sizes (Table 5.3).
        </p>

        <div className="text-[9.6pt] font-bold text-center mt-3 mb-1.5">
          Table 5.2: Automated Quality Check Summary (20 Checks)
        </div>
        <table className="report-table text-[9.1pt] leading-[1.42] mb-5 [&_th]:py-2 [&_td]:py-2">
          <thead>
            <tr>
              <th className="w-[128px]">Check Group</th>
              <th className="w-[46px] text-center">Count</th>
              <th>What Was Checked</th>
              <th className="w-[78px] text-center">Result</th>
            </tr>
          </thead>
          <tbody>
            {TEST_SUITE_ROWS.map((row) => (
              <tr key={row[0]}>
                <td className="font-bold">{row[0]}</td>
                <td className="text-center tabular-nums font-bold">{row[1]}</td>
                <td>{row[2]}</td>
                <td className="text-center font-bold text-[#065F46] whitespace-nowrap">{row[3]}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="text-[9.6pt] font-bold text-center mt-3 mb-1.5">
          Table 5.3: Desktop, Mobile &amp; Language Verification Matrix
        </div>
        <table className="report-table text-[9.1pt] leading-[1.42] mb-5 [&_th]:py-2 [&_td]:py-2">
          <thead>
            <tr>
              <th className="w-[132px]">Scenario Checked</th>
              <th>Layout Result</th>
              <th>Console / Print</th>
              <th>Outcome</th>
            </tr>
          </thead>
          <tbody>
            {BROWSER_QA_ROWS.map((row) => (
              <tr key={row[0]}>
                <td className="font-bold">{row[0]}</td>
                <td>{row[1]}</td>
                <td>{row[2]}</td>
                <td>{row[3]}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="border border-slate-300 bg-slate-50 p-3.5 text-[10pt] leading-[1.55]">
          <strong>Key Issues Fixed During Testing:</strong> (1) Kept the top bar clean and simple
          for students by keeping the report builder on a separate manual link; (2) double-checked
          ₹2.5L versus ₹2.5L–₹5L income boundaries so students never see wrong matches; and (3)
          verified Kannada fonts render clearly on both mobile screens and A4 printouts.
        </div>
      </CitDoubleBodyPage>

      {/* ================= PAGE 15: CHAPTER 6 RESULTS & FIG 6.1 ================= */}
      <CitDoubleBodyPage id="cit-ch6" pageNo={15} meta={meta} hiddenInSingle={isHidden('cit-ch6')}>
        <CitChapterHeading number={6} title="RESULTS, COMMUNITY IMPACT AND SUSTAINABILITY" />

        <CitSectionHeading code="6.1" title="Project Outcomes and Results" />
        <p>
          All metrics reported below are computed directly from SchemeMatch&apos;s live AY 2026–27
          dataset (reference date December 18, 2026) with zero synthetic survey numbers. Table 6.1
          and Figure 6.1 summarize dataset coverage across official government portals.
        </p>

        <div className="text-[9.6pt] font-bold text-center mt-3 mb-1.5">
          Table 6.1: Dataset Coverage &amp; Verification Summary (AY 2026–27)
        </div>
        <table className="report-table text-[9.5pt] leading-[1.45] mb-5 [&_th]:py-2 [&_td]:py-2">
          <thead>
            <tr>
              <th>Metric Category</th>
              <th className="w-[82px] text-center">Value</th>
              <th>Verified Breakdown</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-bold">Total Verified Schemes</td>
              <td className="text-center font-bold tabular-nums">{metrics.totalSchemes}</td>
              <td>SSP, NSP / AICTE, Seva Sindhu &amp; Labour Welfare Boards</td>
            </tr>
            <tr>
              <td className="font-bold">Karnataka SSP Schemes</td>
              <td className="text-center tabular-nums">{metrics.portalCounts['Karnataka SSP']}</td>
              <td>SC, ST, OBC (Vidyasiri), Minority, DTE, Brahmin &amp; Arya Vysya</td>
            </tr>
            <tr>
              <td className="font-bold">Central NSP Schemes</td>
              <td className="text-center tabular-nums">{metrics.portalCounts['National Portal (NSP)']}</td>
              <td>NSP OTR-linked merit, AICTE Pragati, Saksham &amp; Swanath</td>
            </tr>
            <tr>
              <td className="font-bold">Seva Sindhu / Welfare Boards</td>
              <td className="text-center tabular-nums">{metrics.portalCounts['Seva Sindhu / Welfare']}</td>
              <td>Gruha Lakshmi, Yuva Nidhi, KBOCWWB &amp; KLWB assistance</td>
            </tr>
            <tr>
              <td className="font-bold">Unique Verification Documents</td>
              <td className="text-center tabular-nums">{metrics.totalUniqueDocs}</td>
              <td>Shared checklist synced across all matched scheme cards</td>
            </tr>
          </tbody>
        </table>

        <div className="mt-3">
          <PortalDistributionChart metrics={metrics} />
          <div className="text-[9.4pt] font-bold text-center mt-1.5">
            Fig. 6.1: AY 2026–27 Scheme Distribution by Official Government Portal
          </div>
        </div>
        <p className="text-[10.4pt] mt-3">
          Karnataka SSP accounts for the largest share of entries, followed by central NSP/AICTE
          scholarships and Seva Sindhu / Labour Welfare Board grants, giving students one unified
          starting point across state and national aid.
        </p>
      </CitDoubleBodyPage>

      {/* ================= PAGE 16: CHAPTER 6 DEADLINES & BENEFITS ================= */}
      <CitDoubleBodyPage id="cit-ch6-p2" pageNo={16} meta={meta} hiddenInSingle={isHidden('cit-ch6-p2')}>
        <CitSubHeading code="6.1.2" title="Deadline Urgency & Maximum Annual Benefit Analysis" className="mt-0" />
        <p>
          Classifying schemes against the December 18, 2026 snapshot identifies{' '}
          <strong>{metrics.closingSoonCount} closing-soon</strong> schemes (≤ 30 days left),{' '}
          <strong>{metrics.activeLaterCount} active-later</strong> schemes,{' '}
          <strong>{metrics.rollingCount} rolling/ongoing</strong> windows, and{' '}
          <strong>{metrics.closedPhaseOneCount} Phase-1 closed</strong> windows flagged for official
          extension checks (Figure 6.2).
        </p>

        <div className="my-2">
          <DeadlineStatusChart metrics={metrics} />
          <div className="text-[9pt] font-bold text-center mt-1">
            Fig. 6.2: AY 2026–27 Deadline Status &amp; Urgency Breakdown
          </div>
        </div>

        <p className="mt-2">
          Figure 6.3 compares the highest annual indicative benefits (including hosteller allowances
          where applicable) among the top 8 verified schemes, highlighting why early deadline checks
          preserve significant household support.
        </p>

        <div className="my-3">
          <BenefitRangeChart metrics={metrics} />
          <div className="text-[9.4pt] font-bold text-center mt-1.5">
            Fig. 6.3: Maximum Annual Benefit Comparison Across Top 8 Schemes
          </div>
        </div>
        <p className="text-[10.4pt] mt-3">
          Because schemes such as AICTE Pragati and Saksham offer up to ₹50,000 per year and
          hosteller allowances raise state SSP support substantially, sorting closing-soon deadlines
          first helps families act before major assistance windows shut.
        </p>
      </CitDoubleBodyPage>

      {/* ================= PAGE 17: CHAPTER 6 SAMPLE PROFILES ================= */}
      <CitDoubleBodyPage id="cit-ch6-p3" pageNo={17} meta={meta} hiddenInSingle={isHidden('cit-ch6-p3')}>
        <CitSubHeading code="6.1.3" title="Built-In Sample Student Profile Evaluation" className="mt-0" />
        <p>
          Running the deterministic rule engine against SchemeMatch&apos;s three built-in sample
          student profiles confirms clean separation across portal types, income ceilings, and
          special guards (Table 6.2 and Figure 6.4).
        </p>

        <div className="text-[9.6pt] font-bold text-center mt-3 mb-1.5">
          Table 6.2: Evaluation Results for Three Built-In Sample Student Profiles
        </div>
        <table className="report-table text-[9.5pt] leading-[1.48] mb-5 [&_th]:py-2.5 [&_td]:py-2.5">
          <thead>
            <tr>
              <th>Sample Profile</th>
              <th className="w-[58px] text-center">Matched</th>
              <th className="w-[46px] text-center">SSP</th>
              <th className="w-[46px] text-center">NSP</th>
              <th className="w-[50px] text-center">Seva</th>
              <th className="w-[88px] text-right">Top Benefit</th>
            </tr>
          </thead>
          <tbody>
            {metrics.presetResults.map((row) => (
              <tr key={row.id}>
                <td className="font-semibold">{row.label}</td>
                <td className="text-center font-bold tabular-nums">{row.matchedCount}</td>
                <td className="text-center tabular-nums">{row.sspCount}</td>
                <td className="text-center tabular-nums">{row.nspCount}</td>
                <td className="text-center tabular-nums">{row.sevaCount}</td>
                <td className="text-right font-semibold tabular-nums">
                  {formatInr(row.maxSupportInr)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-3">
          <PresetMatchesChart metrics={metrics} />
          <div className="text-[9.4pt] font-bold text-center mt-1.5">
            Fig. 6.4: Matched Schemes by Portal Across Three Sample Student Profiles
          </div>
        </div>

        <CitSubHeading code="6.1.4" title="What These Three Examples Show" className="mt-5" />
        <ul className="list-disc pl-6 space-y-2 text-[10.4pt] leading-[1.55]">
          {metrics.presetResults.map((row) => (
            <li key={`${row.id}-note`}>
              <strong>{row.label}:</strong> Qualifies for <strong>{row.matchedCount} schemes</strong>{' '}
              ({row.sspCount} SSP, {row.nspCount} NSP, {row.sevaCount} Seva Sindhu / Welfare), with
              top annual support up to <strong>{formatInr(row.maxSupportInr)}</strong>.
            </li>
          ))}
        </ul>
      </CitDoubleBodyPage>

      {/* ================= PAGE 18: CHAPTER 6 COMMUNITY BENEFITS ================= */}
      <CitDoubleBodyPage id="cit-ch6-p4" pageNo={18} meta={meta} hiddenInSingle={isHidden('cit-ch6-p4')}>
        <CitSectionHeading code="6.2" title="Benefits to the Community / Organisation" className="mt-0" />
        <p>
          SchemeMatch directly serves students, families, faculty mentors, and college scholarship
          cells by lowering information asymmetry across official portals without replacing them.
          Table 6.3 compares functional discovery capabilities against using each individual portal
          separately.
        </p>

        <div className="text-[9.6pt] font-bold text-center mt-3 mb-1.5">
          Table 6.3: Feature Comparison Against Individual Government Portals
        </div>
        <table className="report-table text-[9.4pt] leading-[1.46] mb-5 [&_th]:py-2.5 [&_td]:py-2.5">
          <thead>
            <tr>
              <th>Capability</th>
              <th className="w-[62px] text-center">SSP</th>
              <th className="w-[62px] text-center">NSP</th>
              <th className="w-[78px] text-center">Seva Sindhu</th>
              <th className="w-[90px] text-center">SchemeMatch</th>
            </tr>
          </thead>
          <tbody>
            {PORTAL_COMPARISON_ROWS.map((row) => (
              <tr key={row[0]}>
                <td className="font-semibold">{row[0]}</td>
                <td className="text-center">{row[1]}</td>
                <td className="text-center">{row[2]}</td>
                <td className="text-center">{row[3]}</td>
                <td className="text-center font-bold text-[#065F46]">{row[4]}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <CitSubHeading code="6.2.1" title="Who Benefits Most" className="mt-3" />
        <p className="mb-2">
          The biggest gains go to students and families who previously relied on guesswork or paid
          cyber-café visits just to learn which scholarships apply to them:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-[10.5pt] leading-[1.58]">
          <li>
            <strong>Students &amp; Parents:</strong> Simple English and Kannada wording avoids
            confusion between state SSP and central NSP OTR registration steps.
          </li>
          <li>
            <strong>College e-Attestation Desks:</strong> Students arrive with printed A4
            checklists confirming RD numbers, Kutumba ID, and NPCI seeding beforehand.
          </li>
          <li>
            <strong>First-Generation Learners:</strong> Clear mismatch reasons show immediately
            when an income cap or course rule does not match, saving time and repeat trips.
          </li>
          <li>
            <strong>Faculty Mentors &amp; NSS Units:</strong> Built-in sample student profiles let
            staff demonstrate real eligibility rules during orientation sessions in seconds.
          </li>
        </ul>
      </CitDoubleBodyPage>

      {/* ================= PAGE 19: CHAPTER 6 SUSTAINABILITY & SDG ================= */}
      <CitDoubleBodyPage id="cit-ch6-p5" pageNo={19} meta={meta} hiddenInSingle={isHidden('cit-ch6-p5')}>
        <CitSectionHeading code="6.3" title="Sustainability and Impact Assessment" className="mt-0" />
        <p>
          <strong>Technical &amp; Financial Sustainability:</strong> With zero backend databases or
          paid services, SchemeMatch costs nearly nothing to keep online. Updating deadlines for a
          new academic year only means updating the scheme list and re-running the automated checks.
        </p>
        <p>
          <strong>Social Sustainability &amp; Privacy:</strong> Trust comes from honesty. No
          personal names, Aadhaar numbers, or documents ever leave the student&apos;s browser, and
          every card links directly to official government (.gov.in) portals.
        </p>

        <div className="text-[9.6pt] font-bold text-center mt-2.5 mb-1.5">
          Table 6.4: Known Limitations and Planned Next Steps
        </div>
        <table className="report-table text-[8.8pt] leading-[1.36] mb-4 [&_th]:py-1.5 [&_td]:py-1.5">
          <thead>
            <tr>
              <th className="w-[27%]">Current Limitation</th>
              <th className="w-[37%]">Why It Matters</th>
              <th className="w-[36%]">Simple Next Step</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-bold">Indicative Check Only</td>
              <td>Final sanction depends on portal e-KYC and officer review.</td>
              <td>Always link clearly to official .gov.in submission portals.</td>
            </tr>
            <tr>
              <td className="font-bold">Manual Date Updates</td>
              <td>Departments sometimes extend SSP deadlines suddenly.</td>
              <td>Update dates yearly and add a simple extension log.</td>
            </tr>
            <tr>
              <td className="font-bold">No Account Sync</td>
              <td>Checklist ticks stay only inside one browser/device.</td>
              <td>Keep shareable URL links and add offline backup export.</td>
            </tr>
            <tr>
              <td className="font-bold">EN / KN Languages Only</td>
              <td>Other regional-language families are not yet covered.</td>
              <td>Add Hindi, Urdu, Tamil, and Telugu translations next.</td>
            </tr>
            <tr>
              <td className="font-bold">Team-Tested Dataset</td>
              <td>Wide campus pilot feedback is not yet collected.</td>
              <td>Run a short pilot with diploma and UG students at CITech.</td>
            </tr>
          </tbody>
        </table>

        <CitSectionHeading code="6.4" title="SDG Mapping and Societal Contribution" className="mt-2" />
        <p className="text-[10.4pt] leading-[1.52]">
          The project primarily supports <strong>UN SDG 4 (Quality Education)</strong> by helping
          students discover and keep scholarships from Pre-Matric to PG levels [13], alongside
          supporting goals <strong>SDG 1</strong> (reducing family fee burden),{' '}
          <strong>SDG 9</strong> (lightweight zero-server web access), <strong>SDG 10</strong>{' '}
          (Kannada &amp; disability inclusion), and <strong>SDG 16</strong> (transparent official
          portal guidance).
        </p>
      </CitDoubleBodyPage>

      {/* ================= PAGE 20: CHAPTER 7 CONCLUSION ================= */}
      <CitDoubleBodyPage id="cit-ch7" pageNo={20} meta={meta} hiddenInSingle={isHidden('cit-ch7')}>
        <CitChapterHeading number={7} title="CONCLUSION AND FUTURE ENHANCEMENTS" />

        <p>
          <strong>Conclusion:</strong> SchemeMatch demonstrates that a simple, zero-login web
          application can resolve real confusion across Karnataka and Central Indian scholarship
          portals for Academic Year 2026–27. By uniting {metrics.totalSchemes} verified schemes and{' '}
          {metrics.totalUniqueDocs} common verification documents inside a bilingual English and
          Kannada tool, the system helps students and families check eligibility clearly, watch
          active versus Phase-1 closed deadlines, prepare mandatory documents (15-digit RD
          certificates, Kutumba ID, NSP OTR, and NPCI Aadhaar-bank seeding), and proceed directly to
          official government (.gov.in) portals with confidence.
        </p>
        <p>
          Automated unit test suites verify dataset schema integrity, income boundary guards,
          deadline urgency ranking, bilingual navigation, and report templates, while headless
          browser inspection confirms zero horizontal overflow and clean A4 PDF generation across
          both desktop and mobile screens.
        </p>

        <CitSectionHeading code="7.1" title="Future Enhancements" className="mt-4" />
        <ol className="list-decimal pl-6 space-y-2.5 leading-[1.6]">
          <li>
            <strong>Additional Regional Languages:</strong> Add Hindi, Urdu, Tamil, and Telugu so
            neighboring-state and multilingual students can check rules comfortably.
          </li>
          <li>
            <strong>Offline Mobile Mode (PWA):</strong> Allow students to install SchemeMatch on
            basic Android phones and view saved document checklists even without internet.
          </li>
          <li>
            <strong>Simple Deadline Extension Alerts:</strong> Maintain a clear yearly notice board
            when SSP or NSP departments publish official date extensions.
          </li>
          <li>
            <strong>Campus Orientation QR Posters:</strong> Share printable department posters with
            QR links that open pre-set diploma and engineering profiles during admissions.
          </li>
          <li>
            <strong>Encrypted Local Backup:</strong> Let users save and restore their checklist ticks
            via a small local file without creating any online account.
          </li>
          <li>
            <strong>Student Pilot &amp; Feedback:</strong> Test with diploma and undergraduate
            batches at CITech to gather real feedback and keep every guide easy to follow.
          </li>
        </ol>

        <div className="mt-6 border border-slate-300 bg-slate-50 p-3.5 text-[10.2pt] leading-[1.55]">
          <strong>Closing Note:</strong> All 20 automated quality checks pass and every screen was
          reviewed on both desktop and mobile viewports. The project mainly supports UN Sustainable
          Development Goal 4 (Quality Education) alongside SDGs 1, 9, 10, and 16.
        </div>
      </CitDoubleBodyPage>

      {/* ================= PAGE 21: REFERENCES [1]–[10] ================= */}
      <CitDoubleBodyPage id="cit-refs" pageNo={21} meta={meta} hiddenInSingle={isHidden('cit-refs')}>
        <h2 className="text-[14.5pt] font-bold text-cit-heading underline mb-1.5">References</h2>
        <p className="text-[10.2pt] italic text-slate-600 mb-4">
          Formatted in IEEE reference style (minimum 15 verified references required).
        </p>
        <div className="space-y-4 text-[10.4pt] leading-[1.6] text-justify">
          {REPORT_REFERENCES.slice(0, 10).map((ref) => (
            <div key={ref.num} className="grid grid-cols-[34px_1fr] gap-2">
              <span className="font-bold tabular-nums">[{ref.num}]</span>
              <span>
                {ref.text}
                {ref.url && (
                  <>
                    {' '}
                    Available:{' '}
                    <span className="text-[#1F4E79] underline break-all">{ref.url}</span>
                  </>
                )}
              </span>
            </div>
          ))}
        </div>
      </CitDoubleBodyPage>

      {/* ================= PAGE 22: REFERENCES [11]–[20] ================= */}
      <CitDoubleBodyPage id="cit-refs-p2" pageNo={22} meta={meta} hiddenInSingle={isHidden('cit-refs-p2')}>
        <h2 className="text-[13.5pt] font-bold text-cit-heading mb-4">
          References (Continued)
        </h2>
        <div className="space-y-4 text-[10.4pt] leading-[1.6] text-justify">
          {REPORT_REFERENCES.slice(10, 20).map((ref) => (
            <div key={ref.num} className="grid grid-cols-[34px_1fr] gap-2">
              <span className="font-bold tabular-nums">[{ref.num}]</span>
              <span>
                {ref.text}
                {ref.url && (
                  <>
                    {' '}
                    Available:{' '}
                    <span className="text-[#1F4E79] underline break-all">{ref.url}</span>
                  </>
                )}
              </span>
            </div>
          ))}
        </div>
      </CitDoubleBodyPage>

      {/* ================= PAGE 23: SDG MAPPING (PART B p. 3) ================= */}
      <CitDoubleBodyPage id="cit-sdg" pageNo={23} meta={meta} hiddenInSingle={isHidden('cit-sdg')}>
        <h2 className="text-[14.5pt] font-bold text-center underline tracking-[0.03em] text-black mt-3 mb-6">
          SDG MAPPING
        </h2>

        <p className="text-[11pt] leading-[1.72] text-justify mb-6">
          The proposed project titled <strong>&ldquo;{meta.projectTitle}&rdquo;</strong> contributes
          to the achievement of the following United Nations Sustainable Development Goals (SDGs).
        </p>

        <table className="report-table text-[10.4pt] leading-[1.58] [&_th]:py-3 [&_th]:px-3 [&_td]:py-3 [&_td]:px-3">
          <thead>
            <tr>
              <th className="w-[78px]">SDG No.</th>
              <th className="w-[162px]">SDG Goal</th>
              <th>Relevance to the Project</th>
            </tr>
          </thead>
          <tbody>
            {SDG_MAPPING_ROWS.map((row) => (
              <tr key={row.sdgNo}>
                <td className="font-bold whitespace-nowrap">{row.sdgNo}</td>
                <td className="font-semibold">{row.goal}</td>
                <td className="text-justify">{row.relevance}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <p className="text-[10.4pt] leading-[1.65] mt-6">
          <strong>Primary vs. Supporting Contribution:</strong> SchemeMatch aligns most closely with{' '}
          <strong>SDG 4 (Quality Education)</strong> because it directly helps students find and
          prepare for financial aid before deadlines close. Its links to <strong>SDG 1</strong>,{' '}
          <strong>SDG 9</strong>, <strong>SDG 10</strong>, and <strong>SDG 16</strong> reflect
          indirect benefits such as reduced family expenses, zero-server web design, Kannada
          language inclusion, and transparent guidance anchored to official government portals.
        </p>
      </CitDoubleBodyPage>

      {/* ================= PAGE 24: APPENDIX – I (A & B) ================= */}
      <CitDoubleBodyPage id="cit-app1a" pageNo={24} meta={meta} hiddenInSingle={isHidden('cit-app1a')}>
        <h2 className="text-[12pt] font-bold underline leading-[1.4] text-black mb-4">
          Appendix – I (Status of the published/Communicated paper/ status of the patent
          filed/published and Code for the program (if any))
        </h2>

        <h3 className="text-[11.2pt] font-bold text-black mt-2 mb-2">
          A. Research Paper Published/Communicated
        </h3>
        <p className="text-[10pt] leading-[1.55] mb-2">
          If a research paper has been published, accepted, or communicated to a journal or
          conference based on the project work, the following details should be provided:
        </p>
        <ul className="list-disc pl-6 space-y-2.5 text-[10pt]">
          <li>
            <strong>Title of the Paper:</strong> __________________________________________________
          </li>
          <li>
            <strong>Name of the Journal/Conference:</strong> _______________________________________
          </li>
          <li>
            <strong>Authors:</strong> _____________________________________________________________
          </li>
          <li>
            <strong>Publication/Submission Date:</strong> __________________________________________
          </li>
          <li>
            <strong>DOI/Paper ID (if available):</strong> __________________________________________
          </li>
          <li>
            <strong>Status:</strong> Published / Accepted / Under Review / Communicated
          </li>
        </ul>
        <p className="text-[9.6pt] mt-3 leading-[1.45]">
          <strong>Supporting Document:</strong> Attach a copy of the published paper, acceptance
          letter, or manuscript submission acknowledgement, as applicable.
        </p>

        <div className="text-center font-bold underline text-[11pt] my-5">OR</div>

        <h3 className="text-[11.2pt] font-bold text-black mb-2">
          B. Patent Filed/Published
        </h3>
        <p className="text-[10pt] leading-[1.55] mb-2">
          If a patent has been filed or published based on the project work, provide the following
          details:
        </p>
        <ul className="list-disc pl-6 space-y-2.5 text-[10pt]">
          <li>
            <strong>Title of the Patent:</strong> _________________________________________________
          </li>
          <li>
            <strong>Inventor(s):</strong> _________________________________________________________
          </li>
          <li>
            <strong>Application Number:</strong> __________________________________________________
          </li>
          <li>
            <strong>Filing/Publication Date:</strong> ______________________________________________
          </li>
          <li>
            <strong>Status:</strong> Filed / Published / Granted
          </li>
        </ul>
        <p className="text-[9.6pt] mt-3 leading-[1.45]">
          <strong>Supporting Document:</strong> Attach a copy of the patent filing acknowledgement,
          publication document, or grant certificate, as applicable.
        </p>
      </CitDoubleBodyPage>

      {/* ================= PAGE 25: APPENDIX – I (C. PROJECT OVERVIEW) ================= */}
      <CitDoubleBodyPage id="cit-app1c" pageNo={25} meta={meta} hiddenInSingle={isHidden('cit-app1c')}>
        <h3 className="text-[12.2pt] font-bold text-black mb-3">
          C. Application Summary &amp; Tools Used
        </h3>
        <p className="text-[10.8pt] leading-[1.62] mb-4">
          To keep this report simple and easy for students, parents, and reviewers to read, source
          code listings and formulas are omitted. The table below summarizes the finished
          SchemeMatch web application and the workflow used by students.
        </p>

        <table className="report-table text-[9.8pt] leading-[1.52] mb-5 [&_th]:py-2.5 [&_th]:px-3 [&_td]:py-2.5 [&_td]:px-3">
          <thead>
            <tr>
              <th className="w-[185px]">Item</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-bold">Web Technologies</td>
              <td>Modern HTML5, CSS3, TypeScript, React 19, and Tailwind CSS</td>
            </tr>
            <tr>
              <td className="font-bold">Data Coverage</td>
              <td>20 verified AY 2026–27 schemes and 14 common verification documents</td>
            </tr>
            <tr>
              <td className="font-bold">Key Features Built</td>
              <td>
                9-choice eligibility checker, English &amp; Kannada (ಕನ್ನಡ) switch, urgent
                deadline sorting, saved document checklist, Academic Guides, and A4 print summary
              </td>
            </tr>
            <tr>
              <td className="font-bold">Testing &amp; Checks</td>
              <td>20 automated quality checks plus desktop (1440px) and mobile (390px) checks</td>
            </tr>
            <tr>
              <td className="font-bold">Privacy Model</td>
              <td>100% browser-local; no accounts, no uploads, and no tracking cookies</td>
            </tr>
            <tr>
              <td className="font-bold">Repository / Demo Link</td>
              <td>
                {meta.githubRepoUrl.trim() ? (
                  <span className="text-[#1F4E79] underline break-all">
                    {meta.githubRepoUrl.trim()}
                  </span>
                ) : (
                  '________________________________________'
                )}
              </td>
            </tr>
          </tbody>
        </table>

        <div className="mt-4">
          <div className="text-[10pt] font-bold text-center mb-2">
            Overview of the Complete Student Workflow (No Account Required)
          </div>
          <DocumentReadinessFlowDiagram />
        </div>

        <div className="mt-5 border border-slate-300 bg-slate-50 p-3.5 text-[10pt] leading-[1.58]">
          <strong>Supporting Notes:</strong> Complete project files can be shared in the
          department archive or repository folder whenever requested during viva evaluation. No
          personal student records are stored anywhere inside the application.
        </div>
      </CitDoubleBodyPage>

      {/* ================= PAGE 26: APPENDIX – II (DRILLBIT PLACEHOLDER) ================= */}
      <CitDoubleBodyPage id="cit-app2" pageNo={26} meta={meta} hiddenInSingle={isHidden('cit-app2')}>
        <h2 className="text-[12pt] font-bold underline leading-[1.4] text-black mb-5">
          Appendix – II (Plagiarism Report Through DrillBit Software, Plagiarism &amp; AI should be
          less than 20%)
        </h2>
        <div className="text-[10.8pt] font-bold uppercase tracking-[0.015em] text-black mb-5">
          ATTACH PLAGIARISM AND AI-GENERATED CONTENT DETECTION REPORT (DRILLBIT SOFTWARE)
        </div>

        <div className="flex-1 border-2 border-dashed border-slate-400 rounded bg-slate-50/60 flex flex-col items-center justify-center p-10 text-center space-y-4">
          <div className="text-[11.5pt] font-bold text-slate-700">
            Reserved Attachment Sheet — DrillBit Software Report
          </div>
          <p className="text-[10pt] text-slate-600 max-w-[125mm] leading-[1.6]">
            Insert or staple the official DrillBit similarity and AI-generated content detection
            summary sheet here before soft binding. Both values must be strictly less than{' '}
            <strong>20%</strong>.
          </p>
          <div className="grid grid-cols-2 gap-6 pt-4 text-[10pt] text-slate-700 w-full max-w-[120mm]">
            <div className="border border-slate-400 bg-white py-3 px-4">
              <div className="font-bold mb-2">Similarity Index</div>
              <div>________ %</div>
            </div>
            <div className="border border-slate-400 bg-white py-3 px-4">
              <div className="font-bold mb-2">AI Content Index</div>
              <div>________ %</div>
            </div>
          </div>
        </div>
      </CitDoubleBodyPage>

      {/* ================= PAGE 27: APPENDIX – III (CERTIFICATE PLACEHOLDER) ================= */}
      <CitDoubleBodyPage id="cit-app3" pageNo={27} meta={meta} hiddenInSingle={isHidden('cit-app3')}>
        <h2 className="text-[12pt] font-bold underline leading-[1.4] text-black mb-5">
          Appendix – III (Copy of the Published/Accepted paper OR Patent Published/Grant certificate
          (If Applicable))
        </h2>

        <div className="flex-1 border-2 border-dashed border-slate-400 rounded bg-slate-50/60 flex flex-col items-center justify-center p-10 text-center space-y-3">
          <div className="text-[11.5pt] font-bold text-slate-700">
            Reserved Attachment Sheet — Supporting Certificate (If Applicable)
          </div>
          <p className="text-[10pt] text-slate-600 max-w-[125mm] leading-[1.6]">
            Attach a copy of the published/accepted research paper, conference acceptance letter, or
            patent publication/grant certificate here before final department submission. Leave
            marked &ldquo;Not Applicable&rdquo; if no external publication or patent is filed.
          </p>
        </div>
      </CitDoubleBodyPage>
    </>
  );
};
