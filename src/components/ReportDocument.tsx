import React from 'react';
import {
  BROWSER_QA_ROWS,
  HARDWARE_REQUIREMENTS,
  LITERATURE_COMPARISON_ROWS,
  LITERATURE_SYSTEMS_ROWS,
  PORTAL_COMPARISON_ROWS,
  REPORT_REFERENCES,
  SOFTWARE_REQUIREMENTS,
  STUDENT_PROFILE_SCHEMA_ROWS,
  TEST_SUITE_ROWS,
  type ReportMetadata,
} from '../data/reportTemplate';
import { DOCS, SCHEMES } from '../data/schemes';
import {
  computeRealReportMetrics,
  formatGuideName,
  formatStudentListInline,
  getDeclarationPronoun,
  REPORT_LIST_OF_FIGURES,
  REPORT_LIST_OF_TABLES,
  REPORT_TOC_PAGE_1,
  REPORT_TOC_PAGE_2,
} from '../utils/reportPagination';
import { formatInr } from '../utils/matching';
import {
  AppScreenshotsGallery,
  BenefitRangeChart,
  ComponentArchitectureDiagram,
  DeadlineStatusChart,
  DocumentReadinessFlowDiagram,
  IncomeBandChart,
  PortalDistributionChart,
  PresetMatchesChart,
  RuleEvaluationFlowDiagram,
  SystemBlockDiagram,
} from './ReportDiagrams';

export interface ReportPageDescriptor {
  id: string;
  label: string;
  shortTitle: string;
  group: 'front' | 'body';
}

export function getReportPageDescriptors(includeAppendices: boolean): ReportPageDescriptor[] {
  const base: ReportPageDescriptor[] = [
    { id: 'rpt-cover', label: 'Cover', shortTitle: 'Cover Page', group: 'front' },
    { id: 'rpt-certificate', label: 'Cert.', shortTitle: 'Certificate', group: 'front' },
    { id: 'rpt-declaration', label: 'Decl.', shortTitle: 'Declaration', group: 'front' },
    { id: 'rpt-acknowledgement', label: 'Ack.', shortTitle: 'Acknowledgement', group: 'front' },
    { id: 'rpt-abstract', label: 'i', shortTitle: 'Abstract', group: 'front' },
    { id: 'rpt-contents', label: 'ii', shortTitle: 'Contents (Part 1)', group: 'front' },
    { id: 'rpt-contents-p2', label: 'iii', shortTitle: 'Contents (Part 2)', group: 'front' },
    { id: 'rpt-lof', label: 'iv', shortTitle: 'List of Figures', group: 'front' },
    { id: 'rpt-lot', label: 'v', shortTitle: 'List of Tables', group: 'front' },
    { id: 'rpt-ch1', label: 'p.1', shortTitle: 'Ch 1: Introduction', group: 'body' },
    { id: 'rpt-ch1-p2', label: 'p.2', shortTitle: '1.2 Problem & Objectives', group: 'body' },
    { id: 'rpt-ch1-p3', label: 'p.3', shortTitle: '1.4 Scope & SDG 4', group: 'body' },
    { id: 'rpt-ch2', label: 'p.4', shortTitle: 'Ch 2: Literature Survey', group: 'body' },
    { id: 'rpt-ch2-p2', label: 'p.5', shortTitle: '2.2 Verification & Access', group: 'body' },
    { id: 'rpt-ch2-p3', label: 'p.6', shortTitle: 'Table 2.1 Existing Portals', group: 'body' },
    { id: 'rpt-ch2-p4', label: 'p.7', shortTitle: '2.3 Research Gap Matrix', group: 'body' },
    { id: 'rpt-ch3', label: 'p.8', shortTitle: 'Ch 3: Methodology', group: 'body' },
    { id: 'rpt-ch3-p2', label: 'p.9', shortTitle: '3.2 Student Details & Income', group: 'body' },
    { id: 'rpt-ch3-p3', label: 'p.10', shortTitle: '3.3 Plain-English 9 Checks', group: 'body' },
    { id: 'rpt-ch3-p4', label: 'p.11', shortTitle: '3.4 Deadlines & Journey', group: 'body' },
    { id: 'rpt-ch3-p5', label: 'p.12', shortTitle: '3.5 EN/KN & Fig 3.4 Flow', group: 'body' },
    { id: 'rpt-ch4', label: 'p.13', shortTitle: 'Ch 4: Implementation', group: 'body' },
    { id: 'rpt-ch4-p2', label: 'p.14', shortTitle: '4.2 App Screens (4.2–4.6)', group: 'body' },
    { id: 'rpt-ch4-p3', label: 'p.15', shortTitle: '4.3 Matching Example & Privacy', group: 'body' },
    { id: 'rpt-ch4-p4', label: 'p.16', shortTitle: '4.5 Quality Checks & Browser', group: 'body' },
    { id: 'rpt-ch4-p5', label: 'p.17', shortTitle: '4.6 Software & Hardware', group: 'body' },
    { id: 'rpt-ch5', label: 'p.18', shortTitle: 'Ch 5: Results & Fig 5.1', group: 'body' },
    { id: 'rpt-ch5-p2', label: 'p.19', shortTitle: '5.2 Deadlines & Benefits', group: 'body' },
    { id: 'rpt-ch5-p3', label: 'p.20', shortTitle: '5.3 Sample Profiles & Fig 5.4', group: 'body' },
    { id: 'rpt-ch5-p4', label: 'p.21', shortTitle: '5.4 Comparative Analysis', group: 'body' },
    { id: 'rpt-ch6', label: 'p.22', shortTitle: 'Ch 6: Conclusion & Roadmap', group: 'body' },
    { id: 'rpt-refs', label: 'p.23', shortTitle: 'References [1]–[10]', group: 'body' },
    { id: 'rpt-refs-p2', label: 'p.24', shortTitle: 'References [11]–[20]', group: 'body' },
  ];

  if (includeAppendices) {
    base.push(
      { id: 'rpt-app-a', label: 'p.25', shortTitle: 'Appendix A (Schemes 1–10)', group: 'body' },
      { id: 'rpt-app-a-p2', label: 'p.26', shortTitle: 'Appendix A (Schemes 11–20)', group: 'body' },
      { id: 'rpt-app-b', label: 'p.27', shortTitle: 'Appendix B (14 Docs)', group: 'body' }
    );
  }
  return base;
}

const DOC_SOURCE_META: Record<string, { issuer: string; portalNote: string }> = {
  aadhaar: { issuer: 'UIDAI (myaadhaar.uidai.gov.in)', portalNote: 'e-KYC identity across SSP, NSP & Seva Sindhu' },
  rd_caste_income: { issuer: 'Revenue Dept. (NadaKacheri)', portalNote: '15-digit RD verification for SC / ST / OBC claims' },
  rd_income: { issuer: 'Revenue Dept. (NadaKacheri)', portalNote: 'Valid income ceiling proof for general & merit aid' },
  kutumba_id: { issuer: 'Centre for e-Governance, GoK', portalNote: 'Mandatory family link on Karnataka SSP portal' },
  nsp_otr: { issuer: 'MeitY / NSP OTR Mobile App', portalNote: '14-digit permanent ID for central & AICTE schemes' },
  prev_marks: { issuer: 'Board / University / College', portalNote: 'Verifies merit cutoff bands (≥60% / ≥80%)' },
  college_bonafide: { issuer: 'Current Institution (e-Attest)', portalNote: 'Mandatory college verification & fee receipt' },
  bank_npci: { issuer: 'Bank Branch / NPCI Mapper', portalNote: 'DBT settlement requires active Aadhaar seeding' },
  udid_disability: { issuer: 'DEPwD (swavlambancard.gov.in)', portalNote: 'Required only for Saksham / PwD ≥ 40% claims' },
  labour_card: { issuer: 'KBOCWWB / KLWB Board', portalNote: 'Valid annual registration card for worker aid' },
  ration_card: { issuer: 'Food & Civil Supplies, GoK', portalNote: 'Family category proof for state welfare schemes' },
  rent_hostel_proof: { issuer: 'Landlord / Warden', portalNote: 'Required for Vidyasiri non-govt hostel allowance' },
  degree_diploma_cert: { issuer: 'University / DTE Karnataka', portalNote: 'Eligibility proof for Yuva Nidhi graduate scheme' },
  minority_declaration: { issuer: 'Directorate of Minorities / RD', portalNote: 'Community attestation for minority post-matric aid' },
};

interface ReportDocumentProps {
  meta: ReportMetadata;
  viewMode?: 'continuous' | 'single';
  activePageId?: string;
  onJumpToId?: (id: string) => void;
}

interface BoxedPageProps {
  id: string;
  pageNumber?: string;
  hiddenInSingle: boolean;
  children: React.ReactNode;
}

const BoxedFrontPage: React.FC<BoxedPageProps> = ({
  id,
  pageNumber,
  hiddenInSingle,
  children,
}) => (
  <article
    id={id}
    data-report-page-id={id}
    className={`report-page report-front-page scroll-mt-44 mx-auto bg-white text-black shadow-[0_2px_14px_rgba(10,37,64,0.12)] print:shadow-none ${
      hiddenInSingle ? 'hidden print:flex' : 'flex'
    }`}
    aria-label={id}
  >
    <div className="report-front-frame flex flex-col justify-between h-full">
      <div className="flex-1 flex flex-col">{children}</div>
      {pageNumber && (
        <div className="text-center text-[11pt] font-bold pt-3">{pageNumber}</div>
      )}
    </div>
  </article>
);

interface BodyPageProps {
  id: string;
  pageNo: number;
  isChapterStart?: boolean;
  hiddenInSingle: boolean;
  meta: ReportMetadata;
  children: React.ReactNode;
}

const BodyReportPage: React.FC<BodyPageProps> = ({
  id,
  pageNo,
  hiddenInSingle,
  meta,
  children,
}) => (
  <article
    id={id}
    data-report-page-id={id}
    className={`report-page report-body-page scroll-mt-44 mx-auto bg-white text-black shadow-[0_2px_14px_rgba(10,37,64,0.12)] print:shadow-none ${
      hiddenInSingle ? 'hidden print:flex' : 'flex'
    }`}
    aria-label={`Report page ${pageNo}`}
  >
    {/* Running Header (displayed cleanly on all body pages matching reference PDF) */}
    <div className="mb-[4.5mm] shrink-0">
      <div className="flex items-baseline justify-between gap-4 pb-[2.5px] text-[9.6pt] text-black leading-tight">
        <span className="truncate">{meta.shortHeaderTitle}</span>
        <span className="tabular-nums shrink-0">{meta.academicYearFooter}</span>
      </div>
      <div className="report-cit-rule" />
    </div>

    {/* Body Content */}
    <div className="flex-1 text-[10.5pt] leading-[1.6] text-justify report-prose">
      {children}
    </div>

    {/* Running Footer */}
    <div className="mt-auto pt-[3mm] shrink-0">
      <div className="report-cit-rule mb-[2mm]" />
      <div className="flex items-baseline justify-between text-[9.6pt] text-black leading-tight">
        <span>DEPT. of {meta.departmentShort || 'CSE'}, CIT, Bengaluru</span>
        <span className="tabular-nums">Page {pageNo}</span>
      </div>
    </div>
  </article>
);

const ChapterHeader: React.FC<{ label: string; title: string }> = ({ label, title }) => (
  <div className="mb-3.5">
    <div className="text-[13.5pt] font-bold uppercase tracking-[0.02em] mb-1.5">{label}</div>
    <div className="text-[14.5pt] font-bold uppercase text-center tracking-[0.02em]">
      {title}
    </div>
  </div>
);

function formatSignatureName(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (trimmed !== trimmed.toUpperCase()) return trimmed;
  return trimmed
    .split(/\s+/)
    .map((word) =>
      word.length <= 2 ? word : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    )
    .join(' ');
}

export const ReportDocument: React.FC<ReportDocumentProps> = ({
  meta,
  viewMode = 'continuous',
  activePageId,
  onJumpToId,
}) => {
  const metrics = computeRealReportMetrics();
  const pronoun = getDeclarationPronoun(meta.students);
  const inlineStudents = formatStudentListInline(meta.students);
  const validStudents = meta.students.filter((s) => s.name.trim().length > 0);
  const displayStudents =
    validStudents.length > 0 ? validStudents : [{ name: 'STUDENT NAME', usn: 'USN' }];

  const isHidden = (id: string) => viewMode === 'single' && activePageId !== id;

  const docEntries = Object.values(DOCS);
  const schemesPage1 = SCHEMES.slice(0, 10);
  const schemesPage2 = SCHEMES.slice(10, 20);
  const refsPage1 = REPORT_REFERENCES.slice(0, 10);
  const refsPage2 = REPORT_REFERENCES.slice(10, 20);

  const visibleTocPage2 = meta.includeAppendices
    ? REPORT_TOC_PAGE_2
    : REPORT_TOC_PAGE_2.filter((r) => !r.isAppendix);
  const visibleTables = meta.includeAppendices
    ? REPORT_LIST_OF_TABLES
    : REPORT_LIST_OF_TABLES.filter((r) => !r.isAppendix);

  const renderLinkText = (targetId: string, content: React.ReactNode) =>
    onJumpToId ? (
      <button
        type="button"
        onClick={() => onJumpToId(targetId)}
        className="no-print-btn text-left hover:underline hover:text-[#1F4E79] cursor-pointer print:no-underline print:text-black"
      >
        {content}
      </button>
    ) : (
      <span>{content}</span>
    );

  return (
    <div className="report-doc-container space-y-7 print:space-y-0">
      {/* ================= FRONT 1: COVER PAGE ================= */}
      <BoxedFrontPage id="rpt-cover" hiddenInSingle={isHidden('rpt-cover')}>
        <div className="flex items-start justify-between gap-2 pt-3">
          <img
            src="/assets/report/vtu-logo.png"
            alt="VTU Belagavi Emblem"
            className="w-[23mm] h-[26mm] object-contain shrink-0"
          />
          <div className="flex-1 text-center pt-3.5 leading-[1.3] min-w-0">
            <div className="text-[13.6pt] font-bold tracking-[0.005em] text-[#1F4E79] whitespace-nowrap">
              {meta.institutionName}
            </div>
            <div className="mt-3 text-[11pt] font-bold text-[#9B0000]">
              {meta.autonomousLine}
            </div>
            <div className="text-[11pt] font-bold text-[#9B0000] mt-2">
              {meta.affiliatedLine}
            </div>
            <div className="text-[11pt] font-bold text-[#9B0000] mt-2">
              {meta.addressLine}
            </div>
          </div>
          <img
            src="/assets/report/citech-logo.png"
            alt="Cambridge Institute of Technology Emblem"
            className="w-[23mm] h-[23mm] object-contain shrink-0 mt-1"
          />
        </div>

        <div className="flex-1 flex flex-col items-center justify-center text-center px-3 py-5">
          <div className="text-[11.8pt] font-bold">{meta.reportTypeLabel}</div>
          <h1 className="mt-4 text-[16.5pt] font-bold leading-[1.42] uppercase text-black max-w-[162mm]">
            {meta.projectTitle}
          </h1>

          <div className="mt-7 text-[11.8pt]">
            Submitted in partial fulfilment of the requirements for the award of the degree
          </div>
          <div className="mt-4 text-[12.8pt] font-bold">{meta.degreeName}</div>
          <div className="mt-2.5 text-[11.8pt]">in</div>
          <div className="mt-2.5 text-[12.8pt] font-bold">
            Computer Science and Engineering
          </div>
          <div className="mt-2.5 text-[11.8pt]">of</div>
          <div className="mt-2.5 text-[12pt]">{meta.universityLine}</div>

          <div className="mt-6 text-[11.8pt]">By</div>
          <div className="mt-3 space-y-2">
            {displayStudents.map((st, idx) => (
              <div key={`${st.usn}-${idx}`} className="text-[12.8pt] font-bold tracking-[0.01em]">
                {st.name} {st.usn ? `(${st.usn})` : ''}
              </div>
            ))}
          </div>

          <div className="mt-9 text-[11.5pt] font-bold">Under the guidance of</div>
          <div className="mt-2.5 text-[12.2pt] font-bold">{formatGuideName(meta.guideName)}</div>
          <div className="mt-1 text-[11.2pt] font-bold">{meta.guideDesignation},</div>
          <div className="mt-1 text-[11.2pt] font-bold">Dept. of CSE, CITech</div>
        </div>

        <div className="text-center pb-6 space-y-2 text-[#9B0000] font-bold">
          <div className="text-[12pt]">{meta.departmentLine}</div>
          <div className="text-[12.2pt]">{meta.institutionName}, BENGALURU-560036</div>
          <div className="text-[12pt] tabular-nums">{meta.academicYearCover}</div>
        </div>
      </BoxedFrontPage>

      {/* ================= FRONT 2: CERTIFICATE ================= */}
      <BoxedFrontPage id="rpt-certificate" hiddenInSingle={isHidden('rpt-certificate')}>
        <div className="flex flex-col h-full justify-between py-2">
          <div>
            <div className="text-center space-y-1.5 pt-1">
              <div className="text-[15.5pt] font-bold text-[#1F4E79] tracking-[0.01em]">
                {meta.institutionName}
              </div>
              <div className="text-[10.8pt] font-bold text-[#1F4E79]">
                {meta.autonomousLine}
              </div>
              <div className="text-[10.3pt] text-[#1F4E79]">
                K. R. Puram, Bengaluru-560036
              </div>
              <div className="text-[11pt] font-bold text-[#1F4E79] uppercase pt-0.5">
                {meta.departmentLine}
              </div>
            </div>

            <div className="flex justify-center my-4">
              <img
                src="/assets/report/citech-logo.png"
                alt="Cambridge Institute of Technology Emblem"
                className="w-[31mm] h-[23mm] object-contain"
              />
            </div>

            <div className="text-center text-[15pt] font-bold text-[#9B0000] tracking-[0.04em] mb-5">
              CERTIFICATE
            </div>

            <p className="text-[11.2pt] leading-[1.78] text-justify px-2">
              Certified that <strong>{inlineStudents}</strong>, bonafide student
              {pronoun.singular ? '' : 's'} of <strong>{meta.institutionName}</strong>,{' '}
              {pronoun.singular ? 'has' : 'have'} successfully completed the{' '}
              {meta.projectPhaseLine} entitled <strong>&ldquo;{meta.projectTitle}&rdquo;</strong> in
              partial fulfilment of the requirements for{' '}
              <strong>{meta.semesterLabel} semester</strong> <strong>{meta.degreeName}</strong> in{' '}
              <strong>Computer Science and Engineering</strong> of{' '}
              <strong>Visvesvaraya Technological University, Belagavi</strong> during academic year{' '}
              <strong className="tabular-nums">{meta.academicYearCover}</strong>. It is certified
              that all corrections and suggestions indicated for Internal Assessment have been
              incorporated in the report deposited in the departmental library. The project report
              has been approved as it satisfies the academic requirements in respect of{' '}
              {meta.courseLine}.
            </p>
          </div>

          <div className="px-2 pb-2 pt-8">
            <div className="grid grid-cols-2 gap-10 text-center text-[10.6pt] font-bold leading-[1.45]">
              <div>
                <div className="w-[46mm] border-t border-dashed border-black mx-auto mb-1.5" />
                <div>Project Guide</div>
                <div>{formatGuideName(meta.guideName)}</div>
                <div>Dept. of CSE, CITech</div>
              </div>
              <div>
                <div className="w-[46mm] border-t border-dashed border-black mx-auto mb-1.5" />
                <div>Head of the Dept.</div>
                <div>{meta.hodName}</div>
                <div>Dept. of CSE, CITech</div>
              </div>
            </div>

            <div className="text-center text-[10.6pt] font-bold leading-[1.45] mt-12">
              <div className="w-[46mm] border-t border-dashed border-black mx-auto mb-1.5" />
              <div>Principal/Director</div>
              <div>{meta.principalName}</div>
              <div>CITech</div>
            </div>

            <div className="text-center text-[10.8pt] font-bold mt-7 mb-7">
              Internal/External Viva
            </div>

            <div className="flex items-start justify-between text-[10.6pt] font-bold">
              <div className="space-y-1.5">
                <div>Name of the Examiners</div>
                <div>1)</div>
                <div>2)</div>
              </div>
              <div>Signature with Date</div>
            </div>
          </div>
        </div>
      </BoxedFrontPage>

      {/* ================= FRONT 3: DECLARATION ================= */}
      <BoxedFrontPage id="rpt-declaration" hiddenInSingle={isHidden('rpt-declaration')}>
        <div className="flex flex-col h-full py-10 px-4">
          <div className="text-center text-[16pt] font-bold tracking-[0.03em] mb-12">
            DECLARATION
          </div>

          <div className="space-y-7 text-[11.6pt] leading-[1.95] text-justify">
            <p className="indent-8">
              {pronoun.subject}, <strong>{inlineStudents}</strong>, student
              {pronoun.singular ? '' : 's'} of <strong>{meta.semesterLabel} semester</strong>{' '}
              {meta.degreeName}, Computer Science and Engineering, {meta.institutionName}, hereby
              declare that the project entitled <strong>&ldquo;{meta.projectTitle}&rdquo;</strong>{' '}
              has been carried out by {pronoun.object} and submitted in partial fulfilment of the
              course requirements of {meta.semesterLabel} semester{' '}
              <strong>{meta.degreeName}</strong> in{' '}
              <strong>Computer Science and Engineering</strong> as prescribed by{' '}
              <strong>Visvesvaraya Technological University, Belagavi</strong>, during the academic
              year <strong className="tabular-nums">{meta.academicYearCover}</strong>.
            </p>
            <p className="indent-8">
              {pronoun.subject} also declare that, to the best of {pronoun.possessive} knowledge and
              belief, the work reported here does not form part of any other report on the basis of
              which a degree or award was conferred on an earlier occasion on this by any other
              student.
            </p>
          </div>

          <div className="mt-24 flex items-start justify-between text-[11.2pt]">
            <div className="space-y-3 pt-4">
              <div>
                Date: {meta.submissionDate ? meta.submissionDate : '__________________'}
              </div>
              <div>Place: {meta.submissionPlace}</div>
            </div>
            <div className="pt-4 text-right font-bold text-[11.2pt] space-y-3 leading-[1.45]">
              {displayStudents.map((st, idx) => (
                <div key={`${st.usn}-${idx}`} className="whitespace-nowrap">
                  {formatSignatureName(st.name)}
                  {st.usn ? ` (${st.usn})` : ''}
                </div>
              ))}
            </div>
          </div>
        </div>
      </BoxedFrontPage>

      {/* ================= FRONT 4: ACKNOWLEDGEMENT ================= */}
      <BoxedFrontPage id="rpt-acknowledgement" hiddenInSingle={isHidden('rpt-acknowledgement')}>
        <div className="flex flex-col h-full py-7 px-3">
          <div className="text-center text-[15.5pt] font-bold tracking-[0.03em] mb-8">
            ACKNOWLEDGEMENT
          </div>

          <div className="space-y-5 text-[11.2pt] leading-[1.78] text-justify">
            <p>
              {pronoun.subject} would like to place on record {pronoun.possessive} deep sense of
              gratitude to <strong>{meta.chairmanName}</strong>, Chairman, Cambridge Group of
              Institutions, Bengaluru, India for providing excellent infrastructure and academic
              environment at CITech, without which this work would not have been possible.
            </p>
            <p>
              {pronoun.subject} {pronoun.singular ? 'am' : 'are'} deeply indebted to{' '}
              <strong>{meta.principalName}</strong>, Principal/Director, CITech, Bengaluru, for
              providing {pronoun.object} the academic ambience and continuous motivation to carry
              out this work and shape {pronoun.possessive} career{pronoun.singular ? '' : 's'}.
            </p>
            <p>
              {pronoun.subject} express {pronoun.possessive} sincere gratitude to{' '}
              <strong>{meta.hodName}</strong>, HOD, Dept. of Computer Science and Engineering,
              CITech, Bengaluru, for his stimulating guidance, continuous encouragement and
              motivation throughout the course of this work.
            </p>
            <p>
              {pronoun.subject} also wish to extend {pronoun.possessive} thanks to{' '}
              <strong>{formatGuideName(meta.guideName)}</strong>, {meta.guideDesignation}, Dept. of CSE, CITech for
              guidance and technical suggestions in completing this community project work.
            </p>
            <p>
              Finally, to all {pronoun.possessive} friends and classmates who stood by{' '}
              {pronoun.object} during testing and verification, and above all to{' '}
              {pronoun.possessive} parents who have been a constant source of encouragement and
              pillar of strength for completing this work successfully.
            </p>
          </div>

          <div className="mt-auto pt-8 self-end text-right text-[11.2pt] font-bold space-y-3 leading-[1.45]">
            {displayStudents.map((st, idx) => (
              <div key={`${st.usn}-${idx}`} className="whitespace-nowrap">
                {formatSignatureName(st.name)}
                {st.usn ? ` (${st.usn})` : ''}
              </div>
            ))}
          </div>
        </div>
      </BoxedFrontPage>

      {/* ================= FRONT 5: ABSTRACT (i) ================= */}
      <BoxedFrontPage id="rpt-abstract" pageNumber="i" hiddenInSingle={isHidden('rpt-abstract')}>
        <div className="py-10 px-4">
          <div className="text-center text-[15.5pt] font-bold tracking-[0.03em] mb-10">
            ABSTRACT
          </div>
          <div className="text-[11.5pt] leading-[1.92] text-justify whitespace-pre-line">
            {meta.abstractText}
          </div>
        </div>
      </BoxedFrontPage>

      {/* ================= FRONT 6: CONTENTS PART 1 (ii) ================= */}
      <BoxedFrontPage id="rpt-contents" pageNumber="ii" hiddenInSingle={isHidden('rpt-contents')}>
        <div className="py-5 px-3">
          <div className="text-center text-[15.5pt] font-bold tracking-[0.03em] mb-7">
            CONTENTS
          </div>

          <div className="space-y-2.5 text-[11pt] font-bold mb-7">
            {[
              ['Abstract', 'i', 'rpt-abstract'],
              ['Contents', 'ii–iii', 'rpt-contents'],
              ['List of Figures', 'iv', 'rpt-lof'],
              ['List of Tables', 'v', 'rpt-lot'],
            ].map(([lbl, pg, tid]) => (
              <div key={lbl} className="grid grid-cols-[1fr_76px] items-baseline">
                {renderLinkText(tid, lbl)}
                <span className="text-center">{pg}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-[96px_1fr_76px] text-[11.2pt] font-bold pb-2 mb-2.5">
            <span>CHAPTERS</span>
            <span />
            <span className="text-center">PAGE NO.</span>
          </div>

          <div className="space-y-2.5 text-[10.7pt]">
            {REPORT_TOC_PAGE_1.map((row, idx) => (
              <div
                key={idx}
                className={`grid grid-cols-[96px_1fr_76px] items-baseline ${
                  row.chapter ? 'font-bold pt-2.5' : ''
                }`}
              >
                <span>{row.chapter}</span>
                {renderLinkText(row.targetId, row.title)}
                <span className="text-center tabular-nums">{row.pageNo}</span>
              </div>
            ))}
          </div>
        </div>
      </BoxedFrontPage>

      {/* ================= FRONT 7: CONTENTS PART 2 (iii) ================= */}
      <BoxedFrontPage
        id="rpt-contents-p2"
        pageNumber="iii"
        hiddenInSingle={isHidden('rpt-contents-p2')}
      >
        <div className="py-5 px-3">
          <div className="text-center text-[13pt] font-bold tracking-[0.03em] mb-6 text-[#1F4E79]">
            CONTENTS (Continued)
          </div>

          <div className="grid grid-cols-[96px_1fr_76px] text-[11.2pt] font-bold pb-2 mb-2.5">
            <span>CHAPTERS</span>
            <span />
            <span className="text-center">PAGE NO.</span>
          </div>

          <div className="space-y-2.5 text-[10.7pt]">
            {visibleTocPage2.map((row, idx) => (
              <div
                key={idx}
                className={`grid grid-cols-[96px_1fr_76px] items-baseline ${
                  row.chapter || row.title.startsWith('References') ? 'font-bold pt-2.5' : ''
                }`}
              >
                <span>{row.chapter}</span>
                {renderLinkText(row.targetId, row.title)}
                <span className="text-center tabular-nums">{row.pageNo}</span>
              </div>
            ))}
          </div>
        </div>
      </BoxedFrontPage>

      {/* ================= FRONT 8: LIST OF FIGURES (iv) ================= */}
      <BoxedFrontPage id="rpt-lof" pageNumber="iv" hiddenInSingle={isHidden('rpt-lof')}>
        <div className="py-5 px-3">
          <div className="text-center text-[15pt] font-bold tracking-[0.03em] mb-6">
            LIST OF FIGURES
          </div>

          <div className="grid grid-cols-[90px_1fr_80px] text-[10.8pt] font-bold pb-2 mb-2.5">
            <span className="text-center">Figure No.</span>
            <span className="text-center">Figure Name</span>
            <span className="text-center">Page No.</span>
          </div>

          <div className="space-y-2.5 text-[9.6pt] leading-[1.36]">
            {REPORT_LIST_OF_FIGURES.map((fig) => (
              <div key={fig.number} className="grid grid-cols-[90px_1fr_80px] items-baseline">
                <span className="text-center tabular-nums font-bold">{fig.number}</span>
                <span className="pr-2">{renderLinkText(fig.targetId, fig.name)}</span>
                <span className="text-center tabular-nums">{fig.pageNo}</span>
              </div>
            ))}
          </div>
        </div>
      </BoxedFrontPage>

      {/* ================= FRONT 9: LIST OF TABLES (v) ================= */}
      <BoxedFrontPage id="rpt-lot" pageNumber="v" hiddenInSingle={isHidden('rpt-lot')}>
        <div className="py-5 px-3">
          <div className="text-center text-[15pt] font-bold tracking-[0.03em] mb-6">
            LIST OF TABLES
          </div>

          <div className="grid grid-cols-[90px_1fr_80px] text-[10.8pt] font-bold pb-2 mb-2.5">
            <span className="text-center">Table No.</span>
            <span className="text-center">Table Name</span>
            <span className="text-center">Page No.</span>
          </div>

          <div className="space-y-2.5 text-[9.5pt] leading-[1.35]">
            {visibleTables.map((tbl) => (
              <div key={tbl.number} className="grid grid-cols-[90px_1fr_80px] items-baseline">
                <span className="text-center tabular-nums font-bold">{tbl.number}</span>
                <span className="pr-2 leading-[1.36]">{renderLinkText(tbl.targetId, tbl.name)}</span>
                <span className="text-center tabular-nums">{tbl.pageNo}</span>
              </div>
            ))}
          </div>
        </div>
      </BoxedFrontPage>

      {/* ================= PAGE 1: CHAPTER 1 OPENING ================= */}
      <BodyReportPage id="rpt-ch1" pageNo={1} isChapterStart meta={meta} hiddenInSingle={isHidden('rpt-ch1')}>
        <ChapterHeader label="CHAPTER 1" title="INTRODUCTION" />
        <h2 className="text-[12.2pt] font-bold mb-3">1.1 Background &amp; Motivation</h2>
        <p>
          Access to timely financial assistance is one of the strongest determinants of higher
          education retention across Karnataka and India. Every academic year, central ministries,
          state welfare departments, statutory councils, and labour welfare boards allocate crores
          of rupees toward tuition reimbursement, maintenance stipends, hostel allowances, and
          targeted guarantee schemes. Yet millions of deserving students from rural, semi-urban,
          and first-generation college households miss active application windows simply because
          eligibility rules are scattered across separate, non-interoperable government websites.
        </p>
        <p>
          In Karnataka alone, a single undergraduate student may simultaneously need to check the
          State Scholarship Portal (SSP) for Social Welfare, Tribal Welfare, Backward Classes,
          Minority, or Technical Education (DTE) schemes; the National Scholarship Portal (NSP) for
          AICTE Pragati, Saksham, Central Sector Scheme, or Prime Minister’s initiatives; the Seva
          Sindhu portal for Yuva Nidhi and Gruha Lakshmi; and specialized boards such as the
          Karnataka Building and Other Construction Workers Welfare Board (KBOCWWB) or the
          Karnataka Labour Welfare Board (KLWB).
        </p>
        <p>
          Compounding this fragmentation are recurring administrative hurdles introduced in
          Academic Year 2026–27: department-specific closing dates that diverge by months (for
          example, December 30, 2026 for Minority Welfare versus January 31, 2027 for SC Social
          Welfare, while Phase-1 OBC closed November 30, 2026), mandatory Aadhaar-based 14-digit
          NSP One-Time Registration (OTR), Kutumba family ID linking, 15-digit RD certificates from
          NadaKacheri, college e-Attestation, and NPCI Aadhaar-bank seeding.
        </p>
        <p>
          <strong>SchemeMatch</strong> was conceived as a 3rd Semester CSE Community Project (
          {meta.courseLine}) to replace confusion and informal hearsay with a fast, transparent,
          zero-login, bilingual web application capable of evaluating a student’s exact eligibility
          across 20 verified schemes directly inside the browser.
        </p>

        <h2 className="text-[11.2pt] font-bold mt-3 mb-1.5">
          1.1.1 Typical Student Application Journey Across Portals
        </h2>
        <table className="report-table text-[8.2pt] leading-[1.32]">
          <thead>
            <tr>
              <th className="w-[17%]">Stage</th>
              <th className="w-[29%]">Official Portal / Authority</th>
              <th className="w-[29%]">Required Action</th>
              <th className="w-[25%]">Common Failure Point</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-bold">1. Discovery</td>
              <td>SSP, NSP, Seva Sindhu, KLWB, KBOCWWB</td>
              <td>Match category, income &amp; hostel rules across notices</td>
              <td>Split portals &amp; Phase-1 closures</td>
            </tr>
            <tr>
              <td className="font-bold">2. Identity &amp; OTR</td>
              <td>MyAadhaar, NadaKacheri, Kutumba, NSP OTR</td>
              <td>15-digit RD cert., Kutumba ID &amp; 14-digit OTR</td>
              <td>Name mismatches or expired RD</td>
            </tr>
            <tr>
              <td className="font-bold">3. Verification</td>
              <td>College Nodal Officer (SSP e-Attest)</td>
              <td>Bonafide, fee receipt &amp; marks verification</td>
              <td>Missed e-Attestation cutoff</td>
            </tr>
            <tr>
              <td className="font-bold">4. Settlement</td>
              <td>NPCI Aadhaar-Bank Mapper (DBT)</td>
              <td>Confirm active Aadhaar-bank DBT seeding</td>
              <td>KYC confused with NPCI seeding</td>
            </tr>
          </tbody>
        </table>
      </BodyReportPage>

      {/* ================= PAGE 2: PROBLEM STATEMENT & OBJECTIVES ================= */}
      <BodyReportPage id="rpt-ch1-p2" pageNo={2} meta={meta} hiddenInSingle={isHidden('rpt-ch1-p2')}>
        <h2 className="text-[12.2pt] font-bold mb-3">1.2 Problem Statement</h2>
        <p>
          Current scholarship discovery relies heavily on manual browsing of multiple government
          portals, PDF circulars, college noticeboards, and informal social-media videos. Such
          channels share four recurring limitations: (a) they do not evaluate a student’s complete
          multi-attribute profile against income and reservation boundaries automatically; (b) they
          rarely explain <em>why</em> a student is excluded from a given scheme; (c) they mix
          expired Phase-1 dates with active deadlines; and (d) English-only terminology creates
          comprehension barriers for Kannada-speaking parents and rural applicants.
        </p>
        <p>
          Furthermore, several third-party aggregator websites require mandatory phone-number
          sign-up, collect sensitive personal identifiers such as Aadhaar or caste certificates,
          or display advertising-driven links that distract students from official government
          (.gov.in) portals.
        </p>

        <h2 className="text-[11.8pt] font-bold mt-4 mb-2">1.3 Objectives</h2>
        <p className="mb-2">
          The primary objective of SchemeMatch is to deliver an accurate, transparent, zero-login
          eligibility checker for Academic Year 2026–27 Karnataka and Central schemes. Specifically,
          the project aims to:
        </p>
        <ul className="list-disc pl-6 space-y-1 text-[9.9pt] leading-[1.48]">
          <li>
            Curate a verified dataset of 20 distinct scholarships and welfare schemes spanning
            Karnataka SSP, Central NSP, Seva Sindhu, and Labour Welfare Boards with official portal
            URLs and AY 2026–27 deadlines.
          </li>
          <li>
            Design a deterministic 9-attribute client-side rule engine evaluating education level,
            social category, annual family income, gender, residential status, domicile, merit
            band, PwD certification (≥ 40%), and parental occupation without false positives.
          </li>
          <li>
            Surface transparent match and mismatch explanations for every evaluated scheme so
            students understand exact qualification rules and income boundaries.
          </li>
          <li>
            Deliver complete bilingual support across English and Kannada (ಕನ್ನಡ) using proper Indic
            typography (Noto Sans Kannada) across forms, results, guides, and governance pages.
          </li>
          <li>
            Prioritize active closing deadlines (≤ 30 days urgency indicator) above rolling and
            Phase-1 closed notices while advising students to inspect official extension circulars.
          </li>
          <li>
            Provide a persistent, browser-local document readiness checklist covering 14 unique
            verification records alongside shareable URL query strings and A4 print reports.
          </li>
          <li>
            Enforce strict privacy-by-design with zero backend storage, zero user accounts, and
            automated unit + cross-viewport browser verification.
          </li>
        </ul>

        <div className="text-[9.6pt] font-bold text-center mt-3 mb-1.5">
          Problem-to-Solution Mapping Across AY 2026–27 Scholarship Discovery
        </div>
        <table className="report-table text-[8.2pt] leading-[1.32]">
          <thead>
            <tr>
              <th className="w-[24%]">Observed Challenge</th>
              <th className="w-[35%]">Impact on Students &amp; Parents</th>
              <th className="w-[41%]">SchemeMatch Design Response</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-bold">Fragmented Deadlines</td>
              <td>Students assume all SSP departments share one cutoff</td>
              <td>Active, rolling &amp; Phase-1 closed sorting with ≤ 30d alerts</td>
            </tr>
            <tr>
              <td className="font-bold">Opaque Eligibility</td>
              <td>Applicants waste hours before failing income caps</td>
              <td>Line-by-line match/mismatch reasons across 9 attributes</td>
            </tr>
            <tr>
              <td className="font-bold">Language Barrier</td>
              <td>English-only notices exclude Kannada-first families</td>
              <td>Paired English / Kannada (ಕನ್ನಡ) interface &amp; guides</td>
            </tr>
            <tr>
              <td className="font-bold">Missing Records</td>
              <td>Forms stall for lack of RD, Kutumba, OTR or NPCI</td>
              <td>Synced 14-document local checklist across schemes</td>
            </tr>
          </tbody>
        </table>
      </BodyReportPage>

      {/* ================= PAGE 3: SCOPE & SIGNIFICANCE ================= */}
      <BodyReportPage id="rpt-ch1-p3" pageNo={3} meta={meta} hiddenInSingle={isHidden('rpt-ch1-p3')}>
        <h2 className="text-[12.2pt] font-bold mb-3">1.4 Scope of the Project</h2>
        <p>
          SchemeMatch operates strictly as a <strong>pre-application eligibility discovery and
          document-readiness tool</strong> covering students studying in Karnataka and across India
          from Pre-Matric and PUC levels through Diploma, Undergraduate (B.E./B.Sc./B.Com./B.A.),
          and Postgraduate programs. The system models Academic Year 2026–27 guidelines, separates
          hosteller versus day-scholar stipend rates wherever notified, and links directly to
          official government submission portals.
        </p>
        <p>
          By design, the application does <em>not</em> store Aadhaar numbers, RD certificate codes,
          bank account numbers, or login credentials; does not scrape protected government portals;
          and does not submit formal scholarship applications on behalf of users. Final sanction
          always rests with the respective State or Central department following institutional
          e-Attestation and NPCI DBT validation.
        </p>

        <h2 className="text-[12.2pt] font-bold mt-4 mb-2">
          1.5 Significance of the Study &amp; UN SDG 4 Alignment
        </h2>
        <p>
          This community project directly advances{' '}
          <strong>United Nations Sustainable Development Goal 4 (Quality Education)</strong>—in
          particular Target 4.3 (equal access to affordable technical, vocational, and higher
          education) and Target 4.b (expanding scholarship access for disadvantaged learners).
        </p>
        <p>
          By executing 100% client-side with zero server dependency, SchemeMatch incurs zero
          ongoing hosting cost for data processing, functions reliably even on modest smartphones
          in low-bandwidth environments, and safeguards family privacy. College helpdesks, NSS
          volunteers, and academic counselors can run live student checks during orientation weeks,
          export crisp A4 summaries, and share pre-filled profile URLs with parents without any
          software installation.
        </p>
        <div className="mt-4 border border-slate-400 bg-[#F8FAFC] p-3.5 text-[10pt]">
          <div className="font-bold text-[#1F4E79] mb-1.5">Key Project Outcomes at a Glance</div>
          <div className="grid grid-cols-3 gap-3 text-center pt-1">
            <div>
              <div className="text-[14.5pt] font-bold tabular-nums">{metrics.totalSchemes}</div>
              <div className="text-[8.6pt] text-slate-600">Verified AY 2026–27 Schemes</div>
            </div>
            <div>
              <div className="text-[14.5pt] font-bold tabular-nums">{metrics.totalUniqueDocs}</div>
              <div className="text-[8.6pt] text-slate-600">Unique Verification Docs</div>
            </div>
            <div>
              <div className="text-[14.5pt] font-bold tabular-nums">100%</div>
              <div className="text-[8.6pt] text-slate-600">Client-Side · EN / KN</div>
            </div>
          </div>
        </div>

        <h2 className="text-[11.6pt] font-bold mt-4 mb-2">
          1.5.1 Primary Beneficiary Communities
        </h2>
        <p>
          The system directly supports first-generation undergraduate and diploma learners from
          SC, ST, OBC, and Minority households; female engineering applicants evaluating AICTE
          Pragati and state welfare options; students residing in private or non-government hostels
          seeking Vidyasiri allowances; learners with benchmark disabilities (UDID ≥ 40%); and
          children of registered construction (KBOCWWB) or organized-sector (KLWB) workers.
        </p>

        <h2 className="text-[11.6pt] font-bold mt-4 mb-2">
          1.6 Organization of the Report
        </h2>
        <p>
          The remainder of this report is structured into five chapters. <strong>Chapter 2</strong>{' '}
          surveys India’s Digital Public Infrastructure across SSP, NSP, Seva Sindhu, labour
          boards, and verification registries, positioning SchemeMatch against existing channels.{' '}
          <strong>Chapter 3</strong> formalizes the 9-attribute student profile vector, exact
          matching predicates, urgency ranking, and bilingual data model. <strong>Chapter 4</strong>{' '}
          details the React 19 + TypeScript implementation, local persistence, print isolation, and
          automated verification suites. <strong>Chapter 5</strong> presents live dataset metrics,
          deadline distributions, and sample student evaluations. <strong>Chapter 6</strong>{' '}
          concludes with limitations, future enhancements, and team contributions, followed by 20
          verified references and complete scheme/document appendices.
        </p>
      </BodyReportPage>

      {/* ================= PAGE 4: CHAPTER 2 OPENING ================= */}
      <BodyReportPage id="rpt-ch2" pageNo={4} isChapterStart meta={meta} hiddenInSingle={isHidden('rpt-ch2')}>
        <ChapterHeader label="CHAPTER 2" title="LITERATURE SURVEY" />
        <h2 className="text-[12.2pt] font-bold mb-3">
          2.1 Review of Indian Digital Public Infrastructure
        </h2>
        <p>
          India’s scholarship ecosystem has undergone significant digitization over the past decade
          through Direct Benefit Transfer (DBT) rails, unified citizen portals, and Aadhaar-linked
          identity verification. While these Digital Public Infrastructure (DPI) platforms have
          dramatically reduced leakage and manual paperwork during disbursement, their
          architectural separation creates an upstream discovery gap for students navigating
          eligibility criteria across state and central ministries.
        </p>
        <p>
          The <strong>Karnataka State Scholarship Portal (SSP)</strong> [1] serves as the unified
          disbursement hub for Post-Matric schemes administered by the Social Welfare Department
          (SC), Tribal Welfare Department (ST), Backward Classes Welfare Department (OBC/Vidyasiri),
          Directorate of Minorities [9], Technical Education (DTE) [8], and Collegiate Education.
          SSP integrates automated verification via Kutumba Family ID [7], NadaKacheri RD
          certificates [6], and college e-Attestation modules. However, each participating
          department publishes independent schedules, income limits, and deadline extensions.
        </p>
        <p>
          At the federal level, the <strong>National Scholarship Portal (NSP)</strong> [2],
          developed under the Ministry of Electronics and Information Technology (MeitY), manages
          central schemes alongside AICTE technical initiatives such as Pragati (for female
          students), Saksham (for students with ≥ 40% disability), and Swanath [3]. Starting in AY
          2026–27, NSP enforces mandatory Aadhaar-based 14-digit One-Time Registration (OTR) and
          clarifies stacking rules allowing eligible applicants to combine one merit-based scheme
          with one or more welfare schemes—information rarely surfaced on state portals.
        </p>
        <p>
          Beyond academic scholarships, Karnataka’s <strong>Seva Sindhu</strong> portal [4] hosts
          universal welfare guarantees such as Gruha Lakshmi and Yuva Nidhi, while statutory labour
          boards such as <strong>KLWB</strong> [5] and <strong>KBOCWWB</strong> [10] operate
          separate application portals (klwbapps.karnataka.gov.in) supporting children of
          registered organized-sector and construction workers.
        </p>

        <h2 className="text-[11.2pt] font-bold mt-2.5 mb-1.5">
          2.1.1 Observed Department-Wise Timeline Divergence (AY 2026–27)
        </h2>
        <p className="mb-1.5 text-[10pt]">
          A direct audit of Karnataka SSP notifications compiled inside SchemeMatch’s{' '}
          <em>Latest Academic Guides</em> confirms how sharply department deadlines diverge within
          the very same portal during Academic Year 2026–27:
        </p>
        <table className="report-table text-[8.3pt] leading-[1.32] mt-1">
          <thead>
            <tr>
              <th className="w-[46%]">Department / Welfare Board</th>
              <th className="w-[28%]">Status (Ref. Dec 18, 2026)</th>
              <th className="w-[26%]">Notified Deadline</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-bold">Minority Welfare Department</td>
              <td className="font-bold text-[#065F46]">Active (Closing Soon)</td>
              <td className="tabular-nums">Dec 30, 2026</td>
            </tr>
            <tr>
              <td className="font-bold">Tribal (ST), DTE, Collegiate &amp; Brahmin Board</td>
              <td className="font-bold text-[#065F46]">Active (Closing Soon)</td>
              <td className="tabular-nums">Dec 31, 2026</td>
            </tr>
            <tr>
              <td className="font-bold">Social Welfare (SC) &amp; Arya Vysya (KACDC)</td>
              <td className="font-bold text-[#1F4E79]">Active (&gt; 30 days)</td>
              <td className="tabular-nums">Jan 31, 2027</td>
            </tr>
            <tr>
              <td className="font-bold">Backward Classes (OBC) &amp; Disability (PwD)</td>
              <td className="font-bold text-[#9B0000]">Closed Phase-1 (Check Ext.)</td>
              <td className="tabular-nums">Nov 30, 2026</td>
            </tr>
          </tbody>
        </table>
        <p className="mt-2 text-[9.9pt]">
          These divergent cutoffs prove why a static noticeboard fails students—discovery tools
          must compute live urgency relative to the active date and surface extension-check
          advisories for Phase-1 closed categories.
        </p>
      </BodyReportPage>

      {/* ================= PAGE 5: VERIFICATION & ACCESSIBILITY ================= */}
      <BodyReportPage id="rpt-ch2-p2" pageNo={5} meta={meta} hiddenInSingle={isHidden('rpt-ch2-p2')}>
        <h2 className="text-[12.2pt] font-bold mb-3">
          2.2 Verification Ecosystems &amp; Multilingual Accessibility
        </h2>
        <p>
          A major cause of rejected scholarship applications is incomplete upstream documentation
          rather than true financial ineligibility. Karnataka’s <strong>NadaKacheri (Atalji
          Janasnehi Kendra)</strong> [6] issues digitally verifiable 15-digit RD-numbered Caste and
          Income certificates that SSP validates programmatically. Similarly, the{' '}
          <strong>Kutumba</strong> social protection database [7] maps household members to
          streamline duplicate prevention across state subsidies.
        </p>
        <p>
          For benefit settlement, <strong>UIDAI MyAadhaar and the NPCI Mapper</strong> [11] require
          every student’s bank account to be explicitly Aadhaar-seeded (DBT-enabled), distinct from
          ordinary KYC linking. For students with benchmark disabilities seeking AICTE Saksham or
          state disability welfare aid, possession of a valid <strong>Unique Disability ID
          (UDID)</strong> [12] certifying ≥ 40% impairment is mandatory.
        </p>
        <p>
          From a human-computer interaction perspective, W3C{' '}
          <strong>Web Content Accessibility Guidelines (WCAG) 2.2</strong> [14] emphasize high
          foreground-to-background contrast, visible keyboard focus rings, responsive touch
          targets, and semantic language attributes. In regional contexts like Karnataka, pairing
          clean Latin typography with <strong>Noto Sans Kannada</strong> [18] ensures conjunct
          ligatures (ಒತ್ತಕ್ಷರ) remain crisp on both desktop displays and budget mobile screens.
        </p>
        <p>
          Finally, architectural principles from privacy-by-design governance frameworks [20] favor
          deterministic client-side rule evaluation over opaque probabilistic chatbots when
          delivering statutory eligibility guidance. Pure TypeScript predicate engines [16], [17]
          guarantee repeatable answers, zero hallucination risk, sub-millisecond evaluation speed,
          and complete auditability of every inclusion or exclusion decision.
        </p>

        <h2 className="text-[11.6pt] font-bold mt-4 mb-2">
          2.2.0 Foundational Verification Records &amp; Rejection Causes
        </h2>
        <p>
          SchemeMatch’s Quick Checklist Guide prioritizes four cross-portal verification records
          that repeatedly block student applications when incomplete or mismatched:
        </p>
        <table className="report-table text-[8.8pt] mt-2">
          <thead>
            <tr>
              <th className="w-[26%]">Record</th>
              <th className="w-[24%]">Issuing Portal</th>
              <th className="w-[50%]">Pre-Submission Requirement</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-bold">15-Digit RD Caste &amp; Income</td>
              <td>nadakacheri.karnataka.gov.in</td>
              <td>Student name must match SSLC marks card verbatim; verify income validity before SSP auto-fetch</td>
            </tr>
            <tr>
              <td className="font-bold">Kutumba Family ID</td>
              <td>kutumba.karnataka.gov.in</td>
              <td>All household members and Aadhaar links must be synchronized for SSP &amp; Seva Sindhu checks</td>
            </tr>
            <tr>
              <td className="font-bold">College e-Attestation</td>
              <td>ssp.postmatric.karnataka.gov.in</td>
              <td>Submit bonafide &amp; fee receipts to college nodal officer so institutional approval completes on time</td>
            </tr>
            <tr>
              <td className="font-bold">NPCI Aadhaar-Bank Seeding</td>
              <td>myaadhaar.uidai.gov.in</td>
              <td>DBT credits strictly to the NPCI-mapped account—not merely e-KYC linked bank branches</td>
            </tr>
          </tbody>
        </table>
      </BodyReportPage>

      {/* ================= PAGE 6: TABLE 2.1 EXISTING SYSTEMS ================= */}
      <BodyReportPage id="rpt-ch2-p3" pageNo={6} meta={meta} hiddenInSingle={isHidden('rpt-ch2-p3')}>
        <h2 className="text-[12.2pt] font-bold mb-3">
          2.2.1 Comparative Overview of Existing Official Portals
        </h2>
        <p>
          Table 2.1 summarizes the primary government portals and verification registries surveyed
          during SchemeMatch’s requirements study, highlighting each platform’s strengths and
          pre-application discovery gaps from a student’s point of view.
        </p>

        <div className="text-[10.5pt] font-bold text-center mt-4 mb-2.5">
          Table 2.1 Summary of Existing Government Portals &amp; Verification Systems
        </div>
        <table className="report-table">
          <thead>
            <tr>
              <th className="w-[19%]">Platform / Registry</th>
              <th className="w-[18%]">Operator / Role</th>
              <th className="w-[24%]">Key Capabilities</th>
              <th className="w-[27%]">Discovery Gap Identified</th>
              <th className="w-[12%]">Refs.</th>
            </tr>
          </thead>
          <tbody>
            {LITERATURE_SYSTEMS_ROWS.map((r) => (
              <tr key={r[0]}>
                <td className="font-bold">{r[0]}</td>
                <td>{r[1]}</td>
                <td>{r[2]}</td>
                <td>{r[3]}</td>
                <td>{r[4]}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <p className="mt-6">
          As Table 2.1 demonstrates, India’s existing digital infrastructure excels at authoritative
          identity validation, application processing, and Direct Benefit Transfer settlement.
          However, each portal operates strictly inside its own ministerial boundary. There is no
          lightweight, zero-login pre-screening utility that lets a Karnataka student answer a
          single 9-field questionnaire once and simultaneously discover matching SSP, NSP, Seva
          Sindhu, and Labour Welfare opportunities alongside exact document readiness steps.
        </p>
        <p>
          This synthesis motivates SchemeMatch’s deliberate architectural separation: keep official
          authentication and disbursement exclusively on official (.gov.in) portals while providing an open,
          auditable, bilingual discovery layer that prepares students accurately before they log
          in.
        </p>

        <h2 className="text-[11.6pt] font-bold mt-4 mb-2">
          2.2.2 Key Synthesis Takeaways from the Portal Audit
        </h2>
        <ol className="list-decimal pl-7 space-y-1.5 text-[10pt]">
          <li>
            <strong>No Single Discovery Hub Exists:</strong> Checking SSP alone misses AICTE
            Pragati/Saksham on NSP, Yuva Nidhi on Seva Sindhu, and KBOCWWB/KLWB labour education
            grants.
          </li>
          <li>
            <strong>Stacking Rules Require Explicit Guidance:</strong> Under AY 2026–27 guidelines,
            students may combine one merit scholarship with non-overlapping welfare support, yet no
            official portal lists compatible cross-portal pairs together.
          </li>
          <li>
            <strong>Document Checks Must Be Deduplicated:</strong> Sharing a single Aadhaar, RD
            certificate, or NPCI verification status across all matched schemes saves redundant
            checklist effort.
          </li>
          <li>
            <strong>Zero-Account Privacy Builds Trust:</strong> Parents and counselors are far more
            willing to check income and category rules in a browser tool that stores zero personal
            data on remote servers.
          </li>
        </ol>
      </BodyReportPage>

      {/* ================= PAGE 7: TABLE 2.2 RESEARCH GAP ================= */}
      <BodyReportPage id="rpt-ch2-p4" pageNo={7} meta={meta} hiddenInSingle={isHidden('rpt-ch2-p4')}>
        <h2 className="text-[12.2pt] font-bold mb-3">
          2.3 Research Gap and Positioning of SchemeMatch
        </h2>
        <p>
          Synthesizing the literature survey reveals a clear gap between authoritative transaction
          portals and informal social-media summaries. Table 2.2 positions SchemeMatch directly
          against existing approaches across capability, limitations, and design advantages.
        </p>

        <div className="text-[10.2pt] font-bold text-center mt-2.5 mb-1.5">
          Table 2.2 Research Gap and Positioning of SchemeMatch
        </div>
        <table className="report-table text-[8.3pt] leading-[1.32]">
          <thead>
            <tr>
              <th className="w-[18%]">Existing Approach</th>
              <th className="w-[22%]">Main Capability</th>
              <th className="w-[23%]">Identified Limitation</th>
              <th className="w-[25%]">SchemeMatch Position</th>
              <th className="w-[12%]">Refs.</th>
            </tr>
          </thead>
          <tbody>
            {LITERATURE_COMPARISON_ROWS.map((row, idx) => (
              <tr
                key={row[0]}
                className={idx === LITERATURE_COMPARISON_ROWS.length - 1 ? 'bg-[#F8FAFC]' : ''}
              >
                <td className="font-bold">{row[0]}</td>
                <td>{row[1]}</td>
                <td>{row[2]}</td>
                <td>{row[3]}</td>
                <td>{row[4]}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2 className="text-[11.2pt] font-bold mt-3 mb-1.5">
          2.3.1 Three Core Gaps Closed by This Work
        </h2>
        <ul className="list-disc pl-6 space-y-1 text-[9.6pt] leading-[1.46]">
          <li>
            <strong>Cross-Portal Unification Gap:</strong> Consolidates 20 official schemes spanning
            Karnataka SSP, Central NSP, Seva Sindhu, and Labour Welfare Boards without duplicating
            government login portals.
          </li>
          <li>
            <strong>Explainability &amp; Boundary-Safety Gap:</strong> Displays passing and failing
            predicates for every scheme—including strict income caps (₹2.5L vs ₹2.5L–₹5L)—instead
            of opaque yes/no badges.
          </li>
          <li>
            <strong>Bilingual &amp; Privacy Gap:</strong> Runs 100% client-side with paired
            English/Kannada copy, browser-saved checklists, and shareable non-PII query URLs.
          </li>
        </ul>

        <h2 className="text-[11.2pt] font-bold mt-2.5 mb-1">2.4 Chapter Summary</h2>
        <p className="text-[9.8pt] leading-[1.48]">
          India’s verification infrastructure (SSP, NSP, NadaKacheri, Kutumba, NPCI, and UDID) is
          mature at transaction time, leaving upstream eligibility discovery as the primary student
          pain point. Chapter 3 translates these findings into formal data models and equations.
        </p>
      </BodyReportPage>

      {/* ================= PAGE 8: CHAPTER 3 OPENING + FIG 3.1 ================= */}
      <BodyReportPage id="rpt-ch3" pageNo={8} isChapterStart meta={meta} hiddenInSingle={isHidden('rpt-ch3')}>
        <ChapterHeader label="CHAPTER 3" title="METHODOLOGY & ARCHITECTURE" />
        <h2 className="text-[12pt] font-bold mb-2.5">
          3.1 End-to-End Pipeline &amp; System Block Diagram
        </h2>
        <div className="my-3">
          <SystemBlockDiagram />
          <div className="text-center text-[10pt] font-bold mt-2">
            Fig 3.1 SchemeMatch End-to-End Client-Side System Block Diagram
          </div>
        </div>
        <p className="mt-4">
          As illustrated in Figure 3.1, SchemeMatch processes every student evaluation through a
          seven-stage, strictly client-side pipeline requiring zero network calls after initial
          application load:
        </p>
        <ol className="list-decimal pl-7 space-y-2 text-[10.4pt]">
          <li>
            <strong>Student Profile Capture:</strong> Collects 9 structured, non-PII attributes
            covering education level, reservation category, annual income band, gender, residential
            status, domicile, merit percentage band, PwD flag, and parental occupation.
          </li>
          <li>
            <strong>Verified Dataset Loading:</strong> Reads 20 strongly typed AY 2026–27 scheme
            records and 14 unique verification document definitions from bundled TypeScript modules.
          </li>
          <li>
            <strong>Deterministic Rule Matcher:</strong> Evaluates each scheme against explicit
            predicate guards and emits localized match or mismatch reasons.
          </li>
          <li>
            <strong>Ranking &amp; Urgency Engine:</strong> Computes days remaining relative to the
            active calendar date, flags ≤ 30-day closing windows, and sorts by urgency or benefit.
          </li>
          <li>
            <strong>Bilingual Presentation Layer:</strong> Renders KPI totals, stacking notes,
            academic deadline guides, and official portal links in English or Kannada (ಕನ್ನಡ).
          </li>
          <li>
            <strong>Local Saving &amp; Sharing:</strong> Keeps checked papers privately inside the
            browser and creates shareable profile links with zero personal uploads.
          </li>
          <li>
            <strong>Output &amp; Action:</strong> Directs students to official government (.gov.in)
            portals and produces printable A4 summaries ready for college verification.
          </li>
        </ol>
        <p className="mt-3 text-[10pt]">
          Because stages 2 through 4 reside exclusively in pure TypeScript modules with zero React
          or DOM dependencies, every rule change can be regression-tested directly under Node.js
          before updating any user-interface component.
        </p>
      </BodyReportPage>

      {/* ================= PAGE 9: STUDENT INPUTS + INCOME CHART ================= */}
      <BodyReportPage id="rpt-ch3-p2" pageNo={9} meta={meta} hiddenInSingle={isHidden('rpt-ch3-p2')}>
        <h2 className="text-[12.2pt] font-bold mb-2.5">
          3.2 Student Details &amp; Family Income Bands
        </h2>
        <p>
          SchemeMatch asks for exactly nine simple, non-personal choices—never a student&apos;s
          name, Aadhaar number, phone number, or bank details. Table 3.1 lists every input and why
          it helps find accurate scholarship matches.
        </p>

        <div className="text-[10.2pt] font-bold text-center mt-3 mb-2">
          Table 3.1 Student Profile Details Used for Matching (9 Inputs)
        </div>
        <table className="report-table text-[8.7pt] leading-[1.35]">
          <thead>
            <tr>
              <th className="w-[22%]">Student Detail</th>
              <th className="w-[18%]">Input Type</th>
              <th className="w-[32%]">Available Choices</th>
              <th className="w-[28%]">How It Is Used</th>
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

        <div className="mt-4">
          <IncomeBandChart />
          <div className="text-center text-[9.6pt] font-bold mt-1.5">
            Fig 3.2 Family Income Bands &amp; Major Scholarship Eligibility Limits
          </div>
        </div>
        <p className="mt-2.5 text-[9.8pt]">
          To stay safe and honest, income checks never guess inside a range. For example, if a
          student picks ₹2.5L–₹5.0L, schemes strictly limited to ₹2.5L are clearly marked as over
          the limit rather than falsely shown as matched.
        </p>
      </BodyReportPage>

      {/* ================= PAGE 10: PLAIN-ENGLISH 9 CHECKS ================= */}
      <BodyReportPage id="rpt-ch3-p3" pageNo={10} meta={meta} hiddenInSingle={isHidden('rpt-ch3-p3')}>
        <h2 className="text-[12.2pt] font-bold mb-2.5">
          3.3 Simple 9-Check Eligibility Guide
        </h2>
        <p>
          For every student profile, SchemeMatch checks all 20 verified schemes against nine clear,
          everyday rules summarized in Table 3.2. A scheme appears as &ldquo;Matched&rdquo; only
          when every required check passes.
        </p>

        <div className="text-[10.2pt] font-bold text-center mt-2.5 mb-2">
          Table 3.2 Plain-English Summary of All 9 Eligibility Checks
        </div>
        <table className="report-table text-[9.4pt] leading-[1.45] [&_th]:py-2 [&_td]:py-2">
          <thead>
            <tr>
              <th className="w-[24%]">Check Name</th>
              <th className="w-[46%]">Simple Question Asked</th>
              <th className="w-[30%]">Example Message Shown</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="font-bold">1. Education Level</td><td>Is the student in an eligible class or course?</td><td>UG / B.E. eligible</td></tr>
            <tr><td className="font-bold">2. Social Category</td><td>Does the student belong to the listed group?</td><td>OBC / SC / ST eligible</td></tr>
            <tr><td className="font-bold">3. Family Income</td><td>Is family income within the scheme ceiling?</td><td>Within ₹2.5L limit</td></tr>
            <tr><td className="font-bold">4. Gender</td><td>Is the scheme open to all or girl students only?</td><td>Girl-student scheme</td></tr>
            <tr><td className="font-bold">5. Stay Type</td><td>Is it for hostellers or day scholars?</td><td>Hostel rate applied</td></tr>
            <tr><td className="font-bold">6. Home State</td><td>Is it for Karnataka residents or all India?</td><td>Karnataka domicile met</td></tr>
            <tr><td className="font-bold">7. Previous Marks</td><td>Does the student meet any minimum marks cutoff?</td><td>60%+ merit satisfied</td></tr>
            <tr><td className="font-bold">8. Disability (PwD)</td><td>If PwD-specific, is 40%+ UDID status selected?</td><td>UDID 40%+ needed</td></tr>
            <tr><td className="font-bold">9. Parent Work</td><td>If for worker families, is labour/construction chosen?</td><td>Labour card needed</td></tr>
          </tbody>
        </table>

        <h2 className="text-[11.4pt] font-bold mt-5 mb-2">
          3.3.1 Simple Real-Life Example (Why Not Matched?)
        </h2>
        <p className="text-[10.4pt] leading-[1.58]">
          Suppose a <strong>Diploma SC Hosteller</strong> with family income{' '}
          <strong>₹1L–₹2.5L</strong> checks Karnataka <strong>Vidyasiri</strong> (which is only for
          day scholars staying outside government hostels). Four checks pass—Diploma course, SC
          category, ₹2.5L income limit, and Karnataka residence—and only one check fails: hostel
          stay. Instead of simply hiding Vidyasiri, SchemeMatch explains plainly:{' '}
          <em>&ldquo;For Day Scholars without Government Hostel.&rdquo;</em> The student immediately
          understands the exact reason without guessing.
        </p>
        <div className="mt-4 border border-slate-300 bg-slate-50 p-3.5 text-[10pt] leading-[1.55]">
          <strong>Safe Income Limit Check:</strong> If a student selects the range{' '}
          <strong>₹2.5L–₹5.0L</strong>, SchemeMatch does not assume the family earns under ₹2.5L.
          Schemes strictly limited to ₹2.5L are clearly marked as over the limit so applicants do
          not spend time on forms that would later be rejected.
        </div>
      </BodyReportPage>

      {/* ================= PAGE 11: DEADLINES & STUDENT JOURNEY ================= */}
      <BodyReportPage id="rpt-ch3-p4" pageNo={11} meta={meta} hiddenInSingle={isHidden('rpt-ch3-p4')}>
        <h2 className="text-[12.2pt] font-bold mb-2.5">
          3.4 Deadline Priority &amp; Document Readiness Journey
        </h2>
        <p>
          Different government departments close their scholarship windows on different dates. To
          help students act on urgent schemes first, SchemeMatch groups every deadline into four
          easy-to-spot status labels (Table 3.3).
        </p>

        <div className="text-[10.2pt] font-bold text-center mt-2.5 mb-2">
          Table 3.3 How Deadlines Are Grouped &amp; Sorted
        </div>
        <table className="report-table text-[9.5pt] leading-[1.45] mb-5 [&_th]:py-2.5 [&_td]:py-2.5">
          <thead>
            <tr>
              <th className="w-[24%]">Status Label</th>
              <th className="w-[24%]">When Shown</th>
              <th className="w-[22%]">List Order</th>
              <th className="w-[30%]">How It Helps Students</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-bold text-[#9B0000]">Closing Soon</td>
              <td>0 to 30 days left</td>
              <td>Shown 1st</td>
              <td>Highlights urgent upcoming cutoffs</td>
            </tr>
            <tr>
              <td className="font-bold text-[#1F4E79]">Active</td>
              <td>More than 30 days left</td>
              <td>Shown 2nd</td>
              <td>Gives calm time to gather papers</td>
            </tr>
            <tr>
              <td className="font-bold text-[#065F46]">Rolling / Open</td>
              <td>No fixed closing date</td>
              <td>Shown 3rd</td>
              <td>Available throughout the year</td>
            </tr>
            <tr>
              <td className="font-bold text-slate-700">Phase-1 Closed</td>
              <td>Date has already passed</td>
              <td>Shown last</td>
              <td>Reminds students to watch extensions</td>
            </tr>
          </tbody>
        </table>

        <h2 className="text-[11.4pt] font-bold mt-4 mb-2">
          3.4.1 Complete 5-Step Student Journey
        </h2>
        <div className="my-2.5">
          <DocumentReadinessFlowDiagram />
          <div className="text-center text-[9.8pt] font-bold mt-1.5">
            Fig 3.3 Five-Step Student Journey from Checking to Applying
          </div>
        </div>

        <ul className="list-disc pl-6 space-y-2 mt-4 text-[10.4pt] leading-[1.55]">
          <li>
            <strong>Automatic Hostel Support Rate:</strong> When a scheme pays a higher allowance
            to hostellers (such as ₹13,500/year instead of ₹7,000/year under SSP SC Post-Matric),
            the correct hostel amount is shown immediately.
          </li>
          <li>
            <strong>Shared Document Progress:</strong> Checking off one common paper such as the
            15-digit RD Caste &amp; Income Certificate updates readiness across every scheme that
            needs it.
          </li>
          <li>
            <strong>Print-Ready Next Step:</strong> Once matched schemes are reviewed, students can
            print a neat one-page checklist to carry to college e-Attestation desks.
          </li>
        </ul>
      </BodyReportPage>

      {/* ================= PAGE 12: BILINGUAL & FLOW ================= */}
      <BodyReportPage id="rpt-ch3-p5" pageNo={12} meta={meta} hiddenInSingle={isHidden('rpt-ch3-p5')}>
        <h2 className="text-[12.2pt] font-bold mb-3">
          3.5 Bilingual Design &amp; Step-by-Step Rule Flow
        </h2>
        <p>
          Instead of relying on rough automatic translation that can change official department
          names or money amounts, SchemeMatch stores carefully reviewed English and Kannada wording
          side by side. Clicking the top-bar language switch updates every heading, option, reason,
          and academic guide immediately while keeping the student&apos;s selected answers intact.
        </p>
        <p>
          Privacy is built into the design from day one: there are no sign-ups, no tracking cookies,
          and no external uploads. Everything stays inside the user&apos;s own browser.
        </p>

        <div className="my-4">
          <RuleEvaluationFlowDiagram />
          <div className="text-center text-[10pt] font-bold mt-2">
            Fig 3.4 Step-by-Step Eligibility Check Flow Diagram
          </div>
        </div>

        <h2 className="text-[11.4pt] font-bold mt-4 mb-2">
          3.5.1 What Is Saved Privately in the Browser
        </h2>
        <table className="report-table text-[9.5pt] leading-[1.45] [&_th]:py-2.5 [&_td]:py-2.5">
          <thead>
            <tr>
              <th className="w-[34%]">Saved Item</th>
              <th className="w-[66%]">Why It Is Saved (Never Uploaded Online)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-bold">Document Checkmarks</td>
              <td>Remembers which of the 14 required papers the student has ready</td>
            </tr>
            <tr>
              <td className="font-bold">Saved Scheme Shortlist</td>
              <td>Keeps track of bookmarked schemes and personal progress stages</td>
            </tr>
            <tr>
              <td className="font-bold">Language Choice</td>
              <td>Remembers whether the user prefers English or Kannada</td>
            </tr>
            <tr>
              <td className="font-bold">Optional Report Details</td>
              <td>Remembers student team details inside the optional report builder</td>
            </tr>
          </tbody>
        </table>

        <p className="mt-4 text-[10.4pt] leading-[1.58]">
          <strong>Why Zero Login Builds Trust:</strong> Many students and parents hesitate to share
          Aadhaar numbers, phone numbers, or family income details on unfamiliar websites. Keeping
          every check inside the browser removes that worry completely, even when using a shared
          college lab computer or library phone.
        </p>
      </BodyReportPage>

      {/* ================= PAGE 13: CHAPTER 4 OPENING + FIG 4.1 ================= */}
      <BodyReportPage id="rpt-ch4" pageNo={13} isChapterStart meta={meta} hiddenInSingle={isHidden('rpt-ch4')}>
        <ChapterHeader label="CHAPTER 4" title="IMPLEMENTATION & VERIFICATION" />
        <h2 className="text-[12.2pt] font-bold mb-2.5">
          4.1 How the Application Is Organized
        </h2>
        <p>
          SchemeMatch is built as a fast, modern web application with zero server databases. Every
          part—the 20-scheme directory, 14-item document list, English and Kannada wording,
          matching rules, academic guides, and printable summary—is separated cleanly so future
          updates stay simple and reliable (Figure 4.1).
        </p>

        <div className="my-4">
          <ComponentArchitectureDiagram />
          <div className="text-center text-[10pt] font-bold mt-2">
            Fig 4.1 Simple Building Blocks of the SchemeMatch Application
          </div>
        </div>

        <h2 className="text-[11.4pt] font-bold mt-4 mb-2">
          4.1.1 Main Sections of the Application
        </h2>
        <table className="report-table text-[8.8pt] leading-[1.38]">
          <thead>
            <tr>
              <th className="w-[30%]">Section</th>
              <th className="w-[70%]">What It Does for Students &amp; Families</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-bold">Scheme Directory</td>
              <td>Holds 20 verified AY 2026–27 schemes with official government links and dates</td>
            </tr>
            <tr>
              <td className="font-bold">Document List</td>
              <td>Central registry of 14 common verification papers linked across matching cards</td>
            </tr>
            <tr>
              <td className="font-bold">English &amp; Kannada Text</td>
              <td>Reviewed side-by-side copy for buttons, forms, reasons, guides, and notices</td>
            </tr>
            <tr>
              <td className="font-bold">Eligibility Checker</td>
              <td>9-option student form, sample profiles, instant matching, and filter bar</td>
            </tr>
            <tr>
              <td className="font-bold">Academic Guides</td>
              <td>AY 2026–27 SSP department deadlines, Phase-1 closed alert, and NSP OTR tips</td>
            </tr>
            <tr>
              <td className="font-bold">Print Summary</td>
              <td>Clean A4 checklist sheet ready to carry to college verification desks</td>
            </tr>
          </tbody>
        </table>
      </BodyReportPage>

      {/* ================= PAGE 14: APP SCREENSHOTS (4.2 - 4.6) ================= */}
      <BodyReportPage id="rpt-ch4-p2" pageNo={14} meta={meta} hiddenInSingle={isHidden('rpt-ch4-p2')}>
        <h2 className="text-[12.2pt] font-bold mb-2.5">
          4.2 Working Application Screenshots
        </h2>
        <p className="mb-3 text-[10pt]">
          Figures 4.2 to 4.6 show real screenshots of the working SchemeMatch application across
          desktop and mobile screens, illustrating the clean layout, bilingual Kannada support, and
          easy-to-read deadline guides.
        </p>

        <AppScreenshotsGallery captionPrefix="Fig 4." startIndex={2} />

        <p className="mt-3 text-[9.6pt] leading-[1.48]">
          Students start on the Eligibility Checker (Fig 4.2), immediately review matched schemes
          and urgency counts (Fig 4.3), switch to Kannada anytime (Fig 4.4), check department
          deadlines under Academic Guides (Fig 4.5), or scroll effortlessly on mobile (Fig 4.6).
        </p>
      </BodyReportPage>

      {/* ================= PAGE 15: STEP-BY-STEP MATCHING EXAMPLE & PRIVACY ================= */}
      <BodyReportPage id="rpt-ch4-p3" pageNo={15} meta={meta} hiddenInSingle={isHidden('rpt-ch4-p3')}>
        <h2 className="text-[12.2pt] font-bold mb-3">
          4.3 Easy Example: How a Match Works
        </h2>
        <p>
          To keep results trustworthy, SchemeMatch compares each student choice directly against the
          official rules—no guesswork and no hidden scoring. Table 4.1 walks through a real check
          for a <strong>Diploma SC Hosteller</strong> earning <strong>₹1L–₹2.5L per year</strong>{' '}
          against Karnataka SSP SC Post-Matric Scholarship.
        </p>

        <div className="text-[10.2pt] font-bold text-center mt-3 mb-2">
          Table 4.1 Sample Rule Check Breakdown (SSP SC Post-Matric)
        </div>
        <table className="report-table text-[9.5pt] leading-[1.46] mb-5 [&_th]:py-2.5 [&_td]:py-2.5">
          <thead>
            <tr>
              <th className="w-[26%]">Rule Checked</th>
              <th className="w-[26%]">Student Choice</th>
              <th className="w-[28%]">Official Requirement</th>
              <th className="w-[20%] text-center">Result</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-bold">Education Level</td>
              <td>Diploma</td>
              <td>PUC / Diploma / UG / PG</td>
              <td className="text-center font-bold text-[#065F46]">Match</td>
            </tr>
            <tr>
              <td className="font-bold">Social Category</td>
              <td>SC</td>
              <td>Scheduled Caste (SC)</td>
              <td className="text-center font-bold text-[#065F46]">Match</td>
            </tr>
            <tr>
              <td className="font-bold">Family Income</td>
              <td>₹1L–₹2.5L</td>
              <td>Up to ₹2.5L / year</td>
              <td className="text-center font-bold text-[#065F46]">Match</td>
            </tr>
            <tr>
              <td className="font-bold">Home State</td>
              <td>Karnataka</td>
              <td>Karnataka Resident</td>
              <td className="text-center font-bold text-[#065F46]">Match</td>
            </tr>
            <tr>
              <td className="font-bold">Stay Type</td>
              <td>Hosteller</td>
              <td>Hostel allowance applies</td>
              <td className="text-center font-bold text-[#1F4E79]">₹13,500 / yr</td>
            </tr>
          </tbody>
        </table>

        <div className="border border-slate-300 bg-slate-50 p-3.5 text-[10.2pt] leading-[1.55] mb-4">
          <strong>Second Quick Example (Why Excluded?):</strong> If the same student checks a
          scheme meant only for girl students (such as AICTE Pragati), SchemeMatch checks gender and
          clearly lists <em>&ldquo;Open to female students only&rdquo;</em> under the Not Matched
          list instead of showing confusing scores or percentages.
        </div>

        <h2 className="text-[12pt] font-bold mt-4 mb-2.5">
          4.4 Privacy, Sharing &amp; Clean Printing
        </h2>
        <ul className="list-disc pl-7 space-y-2.5 text-[10.4pt] leading-[1.58]">
          <li>
            <strong>Private Browser Saving:</strong> Document checkmarks, saved schemes, and
            language preference stay safely inside the student&apos;s own browser and are never sent
            to any server.
          </li>
          <li>
            <strong>Easy Link Sharing:</strong> Students or mentors can copy a single share link
            that opens the same nine choices on another device without storing personal names.
          </li>
          <li>
            <strong>Clean A4 Printing:</strong> Clicking &ldquo;Print Report&rdquo; formats a neat,
            focused summary checklist separated cleanly from menus, filters, and buttons so it is
            easy to carry to college helpdesks.
          </li>
        </ul>
      </BodyReportPage>

      {/* ================= PAGE 16: TEST SUITE & BROWSER QA ================= */}
      <BodyReportPage id="rpt-ch4-p4" pageNo={16} meta={meta} hiddenInSingle={isHidden('rpt-ch4-p4')}>
        <h2 className="text-[12.2pt] font-bold mb-3">
          4.5 Automated Quality Checks &amp; Browser Verification
        </h2>
        <p>
          Reliability was verified through two checks: <strong>20 automated quality checks</strong>{' '}
          covering scheme rules, dates, links, and bilingual text (Table 4.2), plus{' '}
          <strong>desktop and mobile browser inspections</strong> ensuring clear readability and
          clean page fitting (Table 4.3).
        </p>

        <div className="text-[10.2pt] font-bold text-center mt-3 mb-2">
          Table 4.2 Automated Quality Check Summary (20 Checks)
        </div>
        <table className="report-table text-[8.7pt]">
          <thead>
            <tr>
              <th className="w-[24%]">Check Group</th>
              <th className="w-[10%] text-center">Count</th>
              <th className="w-[50%]">What Was Checked</th>
              <th className="w-[16%] text-center">Result</th>
            </tr>
          </thead>
          <tbody>
            {TEST_SUITE_ROWS.map((r) => (
              <tr key={r[0]}>
                <td className="font-bold">{r[0]}</td>
                <td className="text-center tabular-nums font-bold">{r[1]}</td>
                <td>{r[2]}</td>
                <td className="text-center font-bold text-[#065F46]">{r[3]}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="text-[10.2pt] font-bold text-center mt-4 mb-2">
          Table 4.3 Desktop, Mobile &amp; Language Verification Matrix
        </div>
        <table className="report-table text-[8.7pt]">
          <thead>
            <tr>
              <th className="w-[24%]">Verification Scenario</th>
              <th className="w-[24%]">Layout Metric</th>
              <th className="w-[24%]">Console / Print</th>
              <th className="w-[28%]">Outcome</th>
            </tr>
          </thead>
          <tbody>
            {BROWSER_QA_ROWS.map((r) => (
              <tr key={r[0]}>
                <td className="font-bold">{r[0]}</td>
                <td>{r[1]}</td>
                <td>{r[2]}</td>
                <td>{r[3]}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2 className="text-[11.2pt] font-bold mt-4 mb-1.5">
          4.5.1 Key Improvements Caught During Testing
        </h2>
        <ul className="list-disc pl-7 space-y-1.5 text-[9.9pt]">
          <li>
            <strong>Consistent Print Font:</strong> Ensured every heading and paragraph inside A4
            report sheets uses classic Times New Roman for neat college submission.
          </li>
          <li>
            <strong>Smooth Sticky Navigation:</strong> Adjusted scrolling so the top menu stays
            clear without hiding card numbers or mobile controls.
          </li>
          <li>
            <strong>Safe Income Boundaries:</strong> Double-checked ₹2.5L versus ₹2.5L–₹5L ranges
            so students never see misleading matches.
          </li>
        </ul>
      </BodyReportPage>

      {/* ================= PAGE 17: SOFTWARE & HARDWARE TABLES ================= */}
      <BodyReportPage id="rpt-ch4-p5" pageNo={17} meta={meta} hiddenInSingle={isHidden('rpt-ch4-p5')}>
        <h2 className="text-[12.2pt] font-bold mb-4">
          4.6 Software and Hardware Requirements
        </h2>
        <p>
          Tables 4.4 and 4.5 specify the minimal software stack and client device requirements
          needed to build, verify, and operate SchemeMatch locally or on any modern static web
          host.
        </p>

        <div className="text-[10.5pt] font-bold text-center mt-5 mb-2.5">
          Table 4.4 Software Requirements Specification
        </div>
        <table className="report-table">
          <thead>
            <tr>
              <th className="w-[34%]">Component</th>
              <th className="w-[66%]">Specification</th>
            </tr>
          </thead>
          <tbody>
            {SOFTWARE_REQUIREMENTS.map(([k, v]) => (
              <tr key={k}>
                <td className="font-bold">{k}</td>
                <td>{v}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="text-[10.5pt] font-bold text-center mt-7 mb-2.5">
          Table 4.5 Hardware Requirements Specification
        </div>
        <table className="report-table text-[8.8pt]">
          <thead>
            <tr>
              <th className="w-[34%]">Component</th>
              <th className="w-[66%]">Specification</th>
            </tr>
          </thead>
          <tbody>
            {HARDWARE_REQUIREMENTS.map(([k, v]) => (
              <tr key={k}>
                <td className="font-bold">{k}</td>
                <td>{v}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2 className="text-[11.2pt] font-bold mt-4 mb-1.5">
          4.6.1 Build, Deployment &amp; Offline Operation Notes
        </h2>
        <p className="text-[9.9pt]">
          The application runs smoothly in any modern browser with no server database, no login
          wall, and no paid API keys required. After loading once, all eligibility checks, portal
          filters, document ticks, and printable summaries work directly on the student&apos;s
          device.
        </p>
      </BodyReportPage>

      {/* ================= PAGE 18: CHAPTER 5 OPENING + TABLE 5.1 + FIG 5.1 ================= */}
      <BodyReportPage id="rpt-ch5" pageNo={18} isChapterStart meta={meta} hiddenInSingle={isHidden('rpt-ch5')}>
        <ChapterHeader label="CHAPTER 5" title="RESULTS AND DISCUSSION" />
        <h2 className="text-[12pt] font-bold mb-2">5.1 Dataset Coverage &amp; Portal Distribution</h2>
        <p>
          Every quantitative metric presented in this chapter is computed dynamically from
          SchemeMatch’s live TypeScript rule definitions relative to the Academic Year 2026–27
          reference date (December 18, 2026). No placeholder or synthetic figures are used.
        </p>

        <div className="text-[10.4pt] font-bold text-center mt-3 mb-2">
          Table 5.1 Dataset Coverage &amp; Verification Summary (AY 2026–27)
        </div>
        <table className="report-table mb-5">
          <thead>
            <tr>
              <th className="w-[68%]">Dataset Metric</th>
              <th className="w-[32%] text-right">Verified Count</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Total Distinct Scholarship &amp; Welfare Schemes</td>
              <td className="text-right tabular-nums font-bold">{metrics.totalSchemes}</td>
            </tr>
            <tr>
              <td>Karnataka SSP Schemes</td>
              <td className="text-right tabular-nums">{metrics.portalCounts['Karnataka SSP']}</td>
            </tr>
            <tr>
              <td>National Scholarship Portal (NSP) Schemes</td>
              <td className="text-right tabular-nums">
                {metrics.portalCounts['National Portal (NSP)']}
              </td>
            </tr>
            <tr>
              <td>Seva Sindhu / Labour Welfare Schemes</td>
              <td className="text-right tabular-nums">
                {metrics.portalCounts['Seva Sindhu / Welfare']}
              </td>
            </tr>
            <tr>
              <td>Active Upcoming / Rolling / Closed Phase-1</td>
              <td className="text-right tabular-nums">
                {metrics.activeDeadlineCount} / {metrics.rollingCount} / {metrics.closedPhaseOneCount}
              </td>
            </tr>
            <tr>
              <td>Unique Verification Document Records Tracked</td>
              <td className="text-right tabular-nums">{metrics.totalUniqueDocs}</td>
            </tr>
          </tbody>
        </table>

        <PortalDistributionChart metrics={metrics} />
        <div className="text-center text-[10pt] font-bold mt-1.5">
          Fig 5.1 AY 2026–27 Scheme Distribution by Official Government Portal
        </div>
        <p className="mt-3 text-[9.9pt]">
          Figure 5.1 shows that <strong>{metrics.portalCounts['Karnataka SSP']} schemes</strong>{' '}
          reside on Karnataka SSP, <strong>{metrics.portalCounts['National Portal (NSP)']}</strong>{' '}
          on Central NSP, and <strong>{metrics.portalCounts['Seva Sindhu / Welfare']}</strong> on
          Seva Sindhu or statutory labour boards. Covering all three portals side-by-side prevents
          students from overlooking high-value central fellowships or worker-board grants when
          browsing only their state portal.
        </p>
      </BodyReportPage>

      {/* ================= PAGE 19: FIG 5.2 DEADLINES + FIG 5.3 BENEFITS ================= */}
      <BodyReportPage id="rpt-ch5-p2" pageNo={19} meta={meta} hiddenInSingle={isHidden('rpt-ch5-p2')}>
        <h2 className="text-[12pt] font-bold mb-2.5">
          5.2 Deadline Status &amp; Benefit Range Analysis
        </h2>
        <p>
          Figure 5.2 illustrates the live AY 2026–27 urgency breakdown across all 20 verified
          schemes. Because <strong>{metrics.closingSoonCount} schemes</strong> close within 30 days
          of December 18, 2026, prioritizing active closing dates prevents avoidable missed
          applications while keeping Phase-1 closed schemes visible for extension advisories.
        </p>

        <div className="my-3">
          <DeadlineStatusChart metrics={metrics} />
          <div className="text-center text-[10pt] font-bold mt-1.5">
            Fig 5.2 AY 2026–27 Deadline Status &amp; Urgency Breakdown
          </div>
        </div>

        <p className="mt-4">
          Figure 5.3 highlights the top 8 highest annual financial support opportunities in the
          verified dataset (evaluated using maximum hosteller rates wherever notified):
        </p>

        <div className="my-3">
          <BenefitRangeChart metrics={metrics} />
          <div className="text-center text-[10pt] font-bold mt-1.5">
            Fig 5.3 Maximum Annual Benefit Comparison Across Top 8 Schemes
          </div>
        </div>

        <p className="mt-3 text-[9.9pt]">
          Quantitative synthesis of Figures 5.2 and 5.3 confirms that out of{' '}
          <strong>{metrics.totalSchemes} verified schemes</strong>,{' '}
          <strong>{metrics.closingSoonCount}</strong> carry urgent cutoffs within 30 days,{' '}
          <strong>{metrics.activeLaterCount}</strong> remain open beyond 30 days,{' '}
          <strong>{metrics.rollingCount}</strong> operate on rolling windows, and{' '}
          <strong>{metrics.closedPhaseOneCount}</strong> reflect Phase-1 closures requiring portal
          extension monitoring. Annual maxima span up to{' '}
          <strong>{formatInr(metrics.benefitHighlights[0]?.maxAnnualInr ?? 0)}</strong> under top
          central and technical awards (evaluated using notified hosteller ceilings).
        </p>
      </BodyReportPage>

      {/* ================= PAGE 20: SAMPLE PROFILES TABLE 5.2 + FIG 5.4 ================= */}
      <BodyReportPage id="rpt-ch5-p3" pageNo={20} meta={meta} hiddenInSingle={isHidden('rpt-ch5-p3')}>
        <h2 className="text-[12pt] font-bold mb-2.5">
          5.3 Sample Student Profile Evaluation
        </h2>
        <p>
          To validate real-world precision across contrasting student backgrounds, SchemeMatch ships
          three built-in sample student profiles. Table 5.2 and Figure 5.4 present the exact
          matching results generated directly by the application.
        </p>

        <div className="text-[10.4pt] font-bold text-center mt-3 mb-2">
          Table 5.2 Evaluation Results for Three Built-In Sample Student Profiles
        </div>
        <table className="report-table mb-5">
          <thead>
            <tr>
              <th>Sample Student Profile</th>
              <th className="text-center">Matched</th>
              <th className="text-center">SSP / NSP / Seva</th>
              <th className="text-right">Max Support/yr</th>
              <th className="text-center">Closing ≤30d</th>
            </tr>
          </thead>
          <tbody>
            {metrics.presetResults.map((p) => (
              <tr key={p.id}>
                <td>{p.label}</td>
                <td className="text-center tabular-nums font-bold">
                  {p.matchedCount} / {metrics.totalSchemes}
                </td>
                <td className="text-center tabular-nums">
                  {p.sspCount} / {p.nspCount} / {p.sevaCount}
                </td>
                <td className="text-right tabular-nums">{formatInr(p.maxSupportInr)}</td>
                <td className="text-center tabular-nums">{p.closingSoonCount}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <PresetMatchesChart metrics={metrics} />
        <div className="text-center text-[10pt] font-bold mt-2">
          Fig 5.4 Matched Schemes by Portal Across Three Sample Student Profiles
        </div>

        <p className="mt-3.5 text-[9.9pt]">
          Notably, Profile 3 (Diploma SC Hosteller, ₹1.5L) automatically receives the verified
          ₹13,500/yr hosteller rate for Karnataka SSP SC Post-Matric while excluding Vidyasiri
          (which applies strictly to day scholars without government hostel seats). Precision guards
          ensure PwD (Saksham) and construction-worker (KBOCWWB) schemes remain hidden unless
          explicitly enabled, preventing misleading recommendations.
        </p>

        <h2 className="text-[11pt] font-bold mt-3 mb-1.5">
          5.3.1 Live Per-Profile Eligibility Breakdown
        </h2>
        <ul className="list-disc pl-6 space-y-1 text-[9.7pt] leading-[1.48]">
          {metrics.presetResults.map((p) => (
            <li key={p.id}>
              <strong>{p.label}:</strong> Qualifies for{' '}
              <strong>
                {p.matchedCount} of {metrics.totalSchemes} schemes
              </strong>{' '}
              ({p.sspCount} SSP, {p.nspCount} NSP, {p.sevaCount} Seva Sindhu/Welfare), maximum
              single-scheme estimate <strong>{formatInr(p.maxSupportInr)}/yr</strong>, with{' '}
              <strong>{p.closingSoonCount}</strong> closing within 30 days.
            </li>
          ))}
        </ul>
      </BodyReportPage>

      {/* ================= PAGE 21: TABLE 5.3 + DISCUSSION ================= */}
      <BodyReportPage id="rpt-ch5-p4" pageNo={21} meta={meta} hiddenInSingle={isHidden('rpt-ch5-p4')}>
        <h2 className="text-[12pt] font-bold mb-2.5">5.4 Comparative Portal Analysis</h2>
        <p>
          Table 5.3 compares SchemeMatch’s integrated discovery workflow against checking
          individual government portals manually one by one.
        </p>

        <div className="text-[10.4pt] font-bold text-center mt-3 mb-2">
          Table 5.3 Feature Comparison Against Individual Government Portals
        </div>
        <table className="report-table mb-6 text-[9pt]">
          <thead>
            <tr>
              <th className="w-[40%]">Capability</th>
              <th className="text-center">SSP Only</th>
              <th className="text-center">NSP Only</th>
              <th className="text-center">Seva Sindhu</th>
              <th className="text-center">SchemeMatch</th>
            </tr>
          </thead>
          <tbody>
            {PORTAL_COMPARISON_ROWS.map((r) => (
              <tr key={r[0]}>
                <td>{r[0]}</td>
                <td className="text-center">{r[1]}</td>
                <td className="text-center">{r[2]}</td>
                <td className="text-center">{r[3]}</td>
                <td className="text-center font-bold text-[#065F46]">{r[4]}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2 className="text-[12pt] font-bold mb-2.5">5.5 Discussion &amp; Chapter Summary</h2>
        <p>
          Experimental verification demonstrates that deterministic, rule-based client-side
          evaluation delivers sub-millisecond responsiveness, zero hallucination risk, zero server
          hosting cost for inference, and complete offline durability after initial page load.
          Keeping official submission strictly on official government (.gov.in) portals maintains
          legal clarity while maximizing student preparedness.
        </p>
        <p>
          Across all 20 automated checks and desktop/mobile browser tests (1440×900 desktop and
          390×844 mobile), SchemeMatch achieved zero errors and zero horizontal clipping. Together,
          Tables 5.1–5.3 and Figures 5.1–5.4 confirm that the application meets every project goal.
        </p>

        <h2 className="text-[11.2pt] font-bold mt-4 mb-1.5">
          5.5.1 Practical Value for Campus Helpdesks &amp; Families
        </h2>
        <ul className="list-disc pl-7 space-y-1.5 text-[9.9pt]">
          <li>
            <strong>Faster Orientation Screening:</strong> Counselors can load one of the 3 preset
            profiles or adjust 9 fields live to show exact matched schemes within seconds.
          </li>
          <li>
            <strong>Fewer Incomplete Submissions:</strong> Coupling each matched scheme to its
            mandatory documents flags missing RD, Kutumba, OTR, or NPCI seeding before final filing.
          </li>
          <li>
            <strong>Transparent Extension Awareness:</strong> Rather than hiding expired Phase-1
            cutoffs, clear notices guide OBC and PwD students to monitor official SSP updates.
          </li>
        </ul>
      </BodyReportPage>

      {/* ================= PAGE 22: CHAPTER 6 CONCLUSION ================= */}
      <BodyReportPage id="rpt-ch6" pageNo={22} isChapterStart meta={meta} hiddenInSingle={isHidden('rpt-ch6')}>
        <ChapterHeader label="CHAPTER 6" title="CONCLUSION & FUTURE ROADMAP" />
        <p>
          SchemeMatch successfully resolves a real-world civic accessibility challenge faced by
          students and families in Karnataka and across India every scholarship season. By uniting
          20 verified Academic Year 2026–27 schemes spanning Karnataka SSP, Central NSP, Seva Sindhu,
          and statutory Labour Welfare Boards inside a zero-login, bilingual web application, the
          project directly advances <strong>UN Sustainable Development Goal 4 (Quality
          Education)</strong>.
        </p>
        <p>
          The deterministic 9-attribute evaluation engine provides full transparency for every
          inclusion and exclusion rule, highlights active closing dates ahead of Phase-1 closed
          notices, clarifies AY 2026–27 merit-plus-welfare stacking policies, and connects every
          matched opportunity to a persistent 14-item document readiness checklist covering
          NadaKacheri 15-digit RD certificates, Kutumba Family ID, NSP 14-digit OTR, college
          e-Attestation, and NPCI Aadhaar-bank seeding.
        </p>

        <h2 className="text-[12pt] font-bold mt-6 mb-2.5">6.1 Limitations</h2>
        <ul className="list-disc pl-7 space-y-2.5">
          <li>
            Because SchemeMatch runs 100% client-side without scraping government websites, sudden
            extension circulars issued after publication must be confirmed on official SSP/NSP
            portals.
          </li>
          <li>
            Institution-specific accreditation lists, sub-caste reservations, and department merit
            percentiles fluctuate per notification and remain indicative until verified during
            college e-Attestation.
          </li>
        </ul>

        <h2 className="text-[12pt] font-bold mt-6 mb-2.5">6.2 Future Enhancements</h2>
        <ul className="list-disc pl-7 space-y-2.5">
          <li>
            Expand bilingual coverage to additional Karnataka corporations (KMDC, KSWDC, Dr. B. R.
            Ambedkar Development Corporation) and national research fellowships.
          </li>
          <li>
            Add Progressive Web App (PWA) installability and service-worker offline caching for
            rural campuses with intermittent connectivity.
          </li>
          <li>
            Introduce downloadable calendar (.ics) deadline reminders for SSP, NSP, and college
            e-Attestation submission milestones.
          </li>
          <li>
            Support multi-language script packs (Hindi, Telugu, Tamil) while retaining zero-login
            client-side privacy guarantees.
          </li>
        </ul>

        <h2 className="text-[11.4pt] font-bold mt-5 mb-2">
          6.3 Team Contributions (1BCP308 · CITech Bengaluru)
        </h2>
        <table className="report-table text-[8.8pt]">
          <thead>
            <tr>
              <th className="w-[14%] text-center">USN / Code</th>
              <th className="w-[28%]">Team Member</th>
              <th className="w-[58%]">Primary Project Responsibility</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="text-center font-mono font-bold">DIP02</td>
              <td className="font-bold">Adarsh Yalagoud</td>
              <td>Scheme research, AY 2026–27 rules architecture &amp; official portal verification</td>
            </tr>
            <tr>
              <td className="text-center font-mono font-bold">DIP05</td>
              <td className="font-bold">Charan A</td>
              <td>Deterministic eligibility logic, boundary testing &amp; Kannada localization</td>
            </tr>
            <tr>
              <td className="text-center font-mono font-bold">DIP07</td>
              <td className="font-bold">Dhileep Kumar GM</td>
              <td>Frontend systems, accessibility, print isolation &amp; A4 report generator</td>
            </tr>
          </tbody>
        </table>
      </BodyReportPage>

      {/* ================= PAGE 23: REFERENCES [1]-[10] ================= */}
      <BodyReportPage id="rpt-refs" pageNo={23} isChapterStart meta={meta} hiddenInSingle={isHidden('rpt-refs')}>
        <div className="text-[15.5pt] font-bold uppercase text-center tracking-[0.03em] mb-7">
          REFERENCES
        </div>
        <div className="space-y-4 text-[10.2pt] leading-[1.6] text-justify">
          {refsPage1.map((ref) => (
            <div key={ref.num} className="grid grid-cols-[36px_1fr] gap-2">
              <span className="font-bold tabular-nums">[{ref.num}]</span>
              <div>
                <span>{ref.text}</span>
                {ref.url && (
                  <div className="text-[9.4pt] text-[#1F4E79] break-all mt-0.5">{ref.url}</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </BodyReportPage>

      {/* ================= PAGE 24: REFERENCES [11]-[20] ================= */}
      <BodyReportPage id="rpt-refs-p2" pageNo={24} meta={meta} hiddenInSingle={isHidden('rpt-refs-p2')}>
        <div className="text-[13pt] font-bold uppercase text-center tracking-[0.02em] mb-6">
          REFERENCES (Continued)
        </div>
        <div className="space-y-4 text-[10.2pt] leading-[1.6] text-justify">
          {refsPage2.map((ref) => (
            <div key={ref.num} className="grid grid-cols-[36px_1fr] gap-2">
              <span className="font-bold tabular-nums">[{ref.num}]</span>
              <div>
                <span>{ref.text}</span>
                {ref.url && (
                  <div className="text-[9.4pt] text-[#1F4E79] break-all mt-0.5">{ref.url}</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </BodyReportPage>

      {/* ================= OPTIONAL APPENDICES (PAGES 25-27 -> TOTAL 36 PAGES) ================= */}
      {meta.includeAppendices && (
        <>
          {/* PAGE 25: APPENDIX A PART 1 (SCHEMES 1-10) */}
          <BodyReportPage
            id="rpt-app-a"
            pageNo={25}
            isChapterStart
            meta={meta}
            hiddenInSingle={isHidden('rpt-app-a')}
          >
            <ChapterHeader label="APPENDIX A" title="VERIFIED SCHEME DIRECTORY (1–10)" />
            <p className="text-[9.8pt] mb-3">
              Table A.1 lists all 20 verified Academic Year 2026–27 schemes directly from the live
              SchemeMatch directory. Schemes 1–10 appear below.
            </p>
            <table className="report-table text-[8pt] leading-[1.32]">
              <thead>
                <tr>
                  <th className="w-[5%] text-center">#</th>
                  <th className="w-[33%]">Scheme Name</th>
                  <th className="w-[18%]">Portal</th>
                  <th className="w-[14%] text-right">Income Cap</th>
                  <th className="w-[16%] text-right">Est. Max/yr</th>
                  <th className="w-[14%]">Deadline</th>
                </tr>
              </thead>
              <tbody>
                {schemesPage1.map((s, i) => (
                  <tr key={s.id}>
                    <td className="text-center tabular-nums font-bold">{i + 1}</td>
                    <td>
                      <div className="font-bold">{s.title.en}</div>
                      <div className="text-[7.2pt] text-slate-600">{s.department.en}</div>
                    </td>
                    <td>{s.portalType === 'National Portal (NSP)' ? 'NSP (Central)' : s.portalType}</td>
                    <td className="text-right tabular-nums">
                      {s.rules.maxIncomeLakhs === null ? 'No Cap' : `₹${s.rules.maxIncomeLakhs}L`}
                    </td>
                    <td className="text-right tabular-nums font-bold">
                      {formatInr(Math.max(s.annualEstimateInr, s.hostellerAnnualEstimateInr ?? 0))}
                    </td>
                    <td className="tabular-nums">{s.deadline.en.replace(/,?\s*AY\s*2026–27/gi, '')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </BodyReportPage>

          {/* PAGE 26: APPENDIX A PART 2 (SCHEMES 11-20) */}
          <BodyReportPage
            id="rpt-app-a-p2"
            pageNo={26}
            meta={meta}
            hiddenInSingle={isHidden('rpt-app-a-p2')}
          >
            <div className="text-[11.5pt] font-bold text-center mb-2">
              Table A.1 (Continued) Verified Scheme Directory — Schemes 11–20
            </div>
            <table className="report-table text-[8pt] leading-[1.32]">
              <thead>
                <tr>
                  <th className="w-[5%] text-center">#</th>
                  <th className="w-[33%]">Scheme Name</th>
                  <th className="w-[18%]">Portal</th>
                  <th className="w-[14%] text-right">Income Cap</th>
                  <th className="w-[16%] text-right">Est. Max/yr</th>
                  <th className="w-[14%]">Deadline</th>
                </tr>
              </thead>
              <tbody>
                {schemesPage2.map((s, i) => (
                  <tr key={s.id}>
                    <td className="text-center tabular-nums font-bold">{i + 11}</td>
                    <td>
                      <div className="font-bold">{s.title.en}</div>
                      <div className="text-[7.2pt] text-slate-600">{s.department.en}</div>
                    </td>
                    <td>{s.portalType === 'National Portal (NSP)' ? 'NSP (Central)' : s.portalType}</td>
                    <td className="text-right tabular-nums">
                      {s.rules.maxIncomeLakhs === null ? 'No Cap' : `₹${s.rules.maxIncomeLakhs}L`}
                    </td>
                    <td className="text-right tabular-nums font-bold">
                      {formatInr(Math.max(s.annualEstimateInr, s.hostellerAnnualEstimateInr ?? 0))}
                    </td>
                    <td className="tabular-nums">{s.deadline.en.replace(/,?\s*AY\s*2026–27/gi, '')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-4 border border-slate-400 bg-[#F8FAFC] p-3 text-[9pt] leading-[1.5]">
              <div className="font-bold text-[#1F4E79] mb-1">
                Dataset Summary (Computed Live from src/data/schemes.ts)
              </div>
              <div className="grid grid-cols-3 gap-2 tabular-nums">
                <div>
                  <strong>Total Schemes:</strong> {metrics.totalSchemes}
                </div>
                <div>
                  <strong>SSP / NSP / Seva:</strong> {metrics.portalCounts['Karnataka SSP']} /{' '}
                  {metrics.portalCounts['National Portal (NSP)']} /{' '}
                  {metrics.portalCounts['Seva Sindhu / Welfare']}
                </div>
                <div>
                  <strong>Active / Rolling / Closed:</strong> {metrics.activeDeadlineCount} /{' '}
                  {metrics.rollingCount} / {metrics.closedPhaseOneCount}
                </div>
              </div>
              <p className="mt-2 mb-0 text-[8.5pt] text-slate-700">
                Note: Annual maximum estimates display hosteller rates wherever officially
                specified. Verify latest circulars and portal extensions directly on official
                government URLs before submission.
              </p>
            </div>
          </BodyReportPage>

          {/* PAGE 27: APPENDIX B (ALL 14 UNIQUE DOCS) */}
          <BodyReportPage
            id="rpt-app-b"
            pageNo={27}
            isChapterStart
            meta={meta}
            hiddenInSingle={isHidden('rpt-app-b')}
          >
            <ChapterHeader label="APPENDIX B" title="VERIFICATION DOCUMENT REGISTRY" />
            <p className="text-[9.6pt] mb-2">
              Table B.1 lists all {docEntries.length} common verification documents tracked by
              SchemeMatch&apos;s saved readiness checklist.
            </p>
            <table className="report-table report-table-compact">
              <thead>
                <tr>
                  <th className="w-[5%] text-center">#</th>
                  <th className="w-[17%]">Doc Key</th>
                  <th className="w-[29%]">Document Name (EN)</th>
                  <th className="w-[23%]">Issuing Authority</th>
                  <th className="w-[26%]">Portal Requirement Note</th>
                </tr>
              </thead>
              <tbody>
                {docEntries.map((doc, idx) => {
                  const info = DOC_SOURCE_META[doc.id] ?? {
                    issuer: 'Official Authority',
                    portalNote: 'Required during portal verification',
                  };
                  return (
                    <tr key={doc.id}>
                      <td className="text-center tabular-nums font-bold">{idx + 1}</td>
                      <td className="font-mono text-[7.6pt]">{doc.id}</td>
                      <td className="font-bold">{doc.label.en}</td>
                      <td>{info.issuer}</td>
                      <td>{info.portalNote}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <div className="mt-2.5 border border-slate-400 bg-[#F8FAFC] p-2.5 text-[8.6pt] leading-[1.45]">
              <div className="font-bold text-[#1F4E79] mb-1">
                Quick Pre-Submission Priority Note
              </div>
              <p className="mb-0 text-slate-700">
                Four foundational records—<strong>15-Digit RD Caste &amp; Income Certificate</strong>,{' '}
                <strong>Kutumba Family ID</strong>, <strong>College e-Attestation</strong>, and{' '}
                <strong>NPCI Aadhaar-Bank Seeding</strong>—appear across the majority of Karnataka
                SSP and Seva Sindhu schemes. Checking them ready once inside SchemeMatch updates
                readiness percentages across all dependent cards automatically.
              </p>
            </div>
          </BodyReportPage>
        </>
      )}
    </div>
  );
};
