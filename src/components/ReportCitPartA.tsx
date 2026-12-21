import React from 'react';
import {
  REPORT_ABBREVIATIONS,
  type ReportMetadata,
} from '../data/reportTemplate';
import {
  formatGuideName,
  formatStudentListInline,
  getDeclarationPronoun,
  type ListEntry,
  type TocEntry,
} from '../utils/reportPagination';
import type { ReportPageDescriptor } from './ReportDocument';
import { CitDoubleFrontPage } from './ReportCitSheets';

export const CIT_TOC_PAGE_1: TocEntry[] = [
  { chapter: '', title: 'Certificate', pageNo: 'II', targetId: 'cit-cert' },
  { chapter: '', title: 'Declaration', pageNo: 'III', targetId: 'cit-decl' },
  { chapter: '', title: 'Acknowledgment', pageNo: 'IV', targetId: 'cit-ack' },
  { chapter: '', title: 'Abstract', pageNo: 'V', targetId: 'cit-abstract' },
  { chapter: '', title: 'Table of Contents', pageNo: 'VI–VII', targetId: 'cit-toc' },
  { chapter: '', title: 'List of Figures', pageNo: 'VIII', targetId: 'cit-lof' },
  { chapter: '', title: 'List of Tables', pageNo: 'IX', targetId: 'cit-lot' },
  { chapter: '', title: 'List of Abbreviations', pageNo: 'X', targetId: 'cit-abbr' },
  { chapter: 'Chapter 1', title: 'INTRODUCTION', pageNo: '1', targetId: 'cit-ch1' },
  { chapter: '', title: '1.1 Background and Context of the Project', pageNo: '1', isSubItem: true, targetId: 'cit-ch1' },
  { chapter: '', title: '1.2 Problem Identification and Need for the Project', pageNo: '1', isSubItem: true, targetId: 'cit-ch1' },
  { chapter: '', title: '1.3 Project Objectives', pageNo: '2', isSubItem: true, targetId: 'cit-ch1-p2' },
  { chapter: '', title: '1.4 Scope and Expected Outcomes', pageNo: '2', isSubItem: true, targetId: 'cit-ch1-p2' },
  { chapter: 'Chapter 2', title: 'LITERATURE REVIEW AND BASELINE STUDY', pageNo: '3', targetId: 'cit-ch2' },
  { chapter: '', title: '2.1 Review of Existing Studies and Solutions', pageNo: '3', isSubItem: true, targetId: 'cit-ch2' },
  { chapter: '', title: '2.2 Identification of Gaps and Limitations', pageNo: '4', isSubItem: true, targetId: 'cit-ch2-p2' },
  { chapter: '', title: '2.3 Baseline Data Collection & 2.4 Key Findings', pageNo: '5', isSubItem: true, targetId: 'cit-ch2-p3' },
  { chapter: 'Chapter 3', title: 'REQUIREMENTS AND FEASIBILITY ANALYSIS', pageNo: '6', targetId: 'cit-ch3' },
  { chapter: '', title: '3.1 Stakeholder Requirements', pageNo: '6', isSubItem: true, targetId: 'cit-ch3' },
  { chapter: '', title: '3.2 Technical, Operational and Social Feasibility', pageNo: '7', isSubItem: true, targetId: 'cit-ch3-p2' },
  { chapter: '', title: '3.3 Project Planning and Timeline', pageNo: '7', isSubItem: true, targetId: 'cit-ch3-p2' },
  { chapter: 'Chapter 4', title: 'SYSTEM DESIGN AND METHODOLOGY', pageNo: '8', targetId: 'cit-ch4' },
  { chapter: '', title: '4.1 Methodology & Eligibility Rules', pageNo: '8–9', isSubItem: true, targetId: 'cit-ch4' },
  { chapter: '', title: '4.2 System Architecture & Flow Diagrams', pageNo: '10', isSubItem: true, targetId: 'cit-ch4-p3' },
  { chapter: '', title: '4.3 Tools, Technologies and Resources Used', pageNo: '11', isSubItem: true, targetId: 'cit-ch4-p4' },
];

export const CIT_TOC_PAGE_2: TocEntry[] = [
  { chapter: 'Chapter 5', title: 'IMPLEMENTATION / DEVELOPMENT', pageNo: '12', targetId: 'cit-ch5' },
  { chapter: '', title: '5.1 Execution & Application Modules', pageNo: '12', isSubItem: true, targetId: 'cit-ch5' },
  { chapter: '', title: '5.2 Application Screens (Figures 5.1–5.5)', pageNo: '13', isSubItem: true, targetId: 'cit-ch5-p2' },
  { chapter: '', title: '5.3 Demonstration, Testing & Quality Checks', pageNo: '14', isSubItem: true, targetId: 'cit-ch5-p3' },
  { chapter: 'Chapter 6', title: 'RESULTS, COMMUNITY IMPACT AND SUSTAINABILITY', pageNo: '15', targetId: 'cit-ch6' },
  { chapter: '', title: '6.1 Project Outcomes and Results', pageNo: '15–17', isSubItem: true, targetId: 'cit-ch6' },
  { chapter: '', title: '6.2 Benefits to the Community / Organisation', pageNo: '18', isSubItem: true, targetId: 'cit-ch6-p4' },
  { chapter: '', title: '6.3 Sustainability and Impact Assessment', pageNo: '19', isSubItem: true, targetId: 'cit-ch6-p5' },
  { chapter: '', title: '6.4 SDG Mapping and Societal Contribution', pageNo: '19', isSubItem: true, targetId: 'cit-ch6-p5' },
  { chapter: 'Chapter 7', title: 'CONCLUSION AND FUTURE ENHANCEMENTS', pageNo: '20', targetId: 'cit-ch7' },
  { chapter: '', title: 'REFERENCES (IEEE Style, [1]–[20])', pageNo: '21–22', targetId: 'cit-refs' },
  { chapter: '', title: 'SDG MAPPING', pageNo: '23', targetId: 'cit-sdg' },
  { chapter: 'Appendix – I', title: 'Paper / Patent Status & Project Summary', pageNo: '24–25', targetId: 'cit-app1a' },
  { chapter: 'Appendix – II', title: 'Plagiarism & AI Report (DrillBit < 20%)', pageNo: '26', targetId: 'cit-app2' },
  { chapter: 'Appendix – III', title: 'Published Paper / Patent Certificate', pageNo: '27', targetId: 'cit-app3' },
];

export const CIT_LIST_OF_FIGURES: ListEntry[] = [
  { number: '3.1', name: '12-Week Community Project Plan (Gantt Chart)', pageNo: '7', targetId: 'cit-ch3-p2' },
  { number: '4.1', name: 'SchemeMatch System Overview Diagram', pageNo: '8', targetId: 'cit-ch4' },
  { number: '4.2', name: 'Family Income Bands & Major Scholarship Limits', pageNo: '9', targetId: 'cit-ch4-p2' },
  { number: '4.3', name: 'Step-by-Step Eligibility Check Flow Diagram', pageNo: '10', targetId: 'cit-ch4-p3' },
  { number: '4.4', name: 'Simple Building Blocks of the Web Application', pageNo: '10', targetId: 'cit-ch4-p3' },
  { number: '5.1', name: 'Eligibility Checker & Student Form (English)', pageNo: '13', targetId: 'cit-ch5-p2' },
  { number: '5.2', name: 'Matched Schemes, Summary Bar & Filters', pageNo: '13', targetId: 'cit-ch5-p2' },
  { number: '5.3', name: 'Bilingual Kannada (ಕನ್ನಡ) View', pageNo: '13', targetId: 'cit-ch5-p2' },
  { number: '5.4', name: 'Academic Guides & SSP Deadlines', pageNo: '13', targetId: 'cit-ch5-p2' },
  { number: '5.5', name: 'Mobile Responsive View', pageNo: '13', targetId: 'cit-ch5-p2' },
  { number: '6.1', name: 'Number of Schemes by Official Portal', pageNo: '15', targetId: 'cit-ch6' },
  { number: '6.2', name: 'AY 2026–27 Deadline Status Breakdown', pageNo: '16', targetId: 'cit-ch6-p2' },
  { number: '6.3', name: 'Maximum Annual Support — Top 8 Schemes', pageNo: '16', targetId: 'cit-ch6-p2' },
  { number: '6.4', name: 'Matched Schemes by Portal for Three Sample Students', pageNo: '17', targetId: 'cit-ch6-p3' },
];

export const CIT_LIST_OF_TABLES: ListEntry[] = [
  { number: '2.1', name: 'Summary of Existing Government Portals & Verification Systems', pageNo: '4', targetId: 'cit-ch2-p2' },
  { number: '2.2', name: 'Research Gap and Positioning of SchemeMatch', pageNo: '4', targetId: 'cit-ch2-p2' },
  { number: '3.1', name: 'Student Profile Details Used for Matching (9 Inputs)', pageNo: '6', targetId: 'cit-ch3' },
  { number: '3.2', name: 'Project Planning and 12-Week Timeline Summary', pageNo: '7', targetId: 'cit-ch3-p2' },
  { number: '4.1', name: 'Plain-English Summary of All 9 Eligibility Checks', pageNo: '9', targetId: 'cit-ch4-p2' },
  { number: '4.2', name: 'Software Requirements Specification', pageNo: '11', targetId: 'cit-ch4-p4' },
  { number: '4.3', name: 'Hardware Requirements Specification', pageNo: '11', targetId: 'cit-ch4-p4' },
  { number: '5.1', name: 'Main Modules of the SchemeMatch Application', pageNo: '12', targetId: 'cit-ch5' },
  { number: '5.2', name: 'Automated Quality Check Summary (20 Checks)', pageNo: '14', targetId: 'cit-ch5-p3' },
  { number: '5.3', name: 'Desktop, Mobile & Language Verification Matrix', pageNo: '14', targetId: 'cit-ch5-p3' },
  { number: '6.1', name: 'Dataset Coverage & Verification Summary (AY 2026–27)', pageNo: '15', targetId: 'cit-ch6' },
  { number: '6.2', name: 'Evaluation Results for Three Sample Student Profiles', pageNo: '17', targetId: 'cit-ch6-p3' },
  { number: '6.3', name: 'Feature Comparison Against Individual Government Portals', pageNo: '18', targetId: 'cit-ch6-p4' },
  { number: '6.4', name: 'Known Limitations and Planned Next Steps', pageNo: '19', targetId: 'cit-ch6-p5' },
];

export function getCitPartAPageDescriptors(
  includeGuidelines: boolean
): ReportPageDescriptor[] {
  const pages: ReportPageDescriptor[] = [];
  if (includeGuidelines) {
    pages.push({
      id: 'cit-guidelines',
      label: 'Guide',
      shortTitle: '1BCP308 Guidelines',
      group: 'front',
    });
  }
  pages.push(
    { id: 'cit-cover', label: 'Cover', shortTitle: 'Part A: Cover Page', group: 'front' },
    { id: 'cit-cert', label: 'II', shortTitle: 'Certificate (II)', group: 'front' },
    { id: 'cit-decl', label: 'III', shortTitle: 'Declaration (III)', group: 'front' },
    { id: 'cit-ack', label: 'IV', shortTitle: 'Acknowledgement (IV)', group: 'front' },
    { id: 'cit-abstract', label: 'V', shortTitle: 'Abstract (V)', group: 'front' },
    { id: 'cit-toc', label: 'VI', shortTitle: 'Table of Contents (VI)', group: 'front' },
    { id: 'cit-toc-p2', label: 'VII', shortTitle: 'Table of Contents (VII)', group: 'front' },
    { id: 'cit-lof', label: 'VIII', shortTitle: 'List of Figures (VIII)', group: 'front' },
    { id: 'cit-lot', label: 'IX', shortTitle: 'List of Tables (IX)', group: 'front' },
    { id: 'cit-abbr', label: 'X', shortTitle: 'List of Abbreviations (X)', group: 'front' }
  );
  return pages;
}

interface ReportCitPartAProps {
  meta: ReportMetadata;
  includeGuidelines: boolean;
  isHidden: (id: string) => boolean;
  onJumpToId?: (id: string) => void;
}

export const ReportCitPartA: React.FC<ReportCitPartAProps> = ({
  meta,
  includeGuidelines,
  isHidden,
  onJumpToId,
}) => {
  const displayStudents =
    meta.students.filter((s) => s.name.trim()).length > 0
      ? meta.students.filter((s) => s.name.trim())
      : [{ name: 'Student Name', usn: '1CD24CS001' }];

  const inlineStudents = formatStudentListInline(displayStudents);
  const pronoun = getDeclarationPronoun(displayStudents);

  const leftAbbr = REPORT_ABBREVIATIONS.slice(0, Math.ceil(REPORT_ABBREVIATIONS.length / 2));
  const rightAbbr = REPORT_ABBREVIATIONS.slice(Math.ceil(REPORT_ABBREVIATIONS.length / 2));

  const renderLink = (targetId: string, text: React.ReactNode, className = '') => {
    if (!onJumpToId) return <span className={className}>{text}</span>;
    return (
      <button
        type="button"
        onClick={() => onJumpToId(targetId)}
        className={`text-left bg-transparent border-0 p-0 cursor-pointer hover:underline hover:text-[#1F4E79] transition-colors ${className}`}
      >
        {text}
      </button>
    );
  };

  const ayDisplay = meta.academicYearCover.replace('-', ' – ');

  return (
    <>
      {/* ================= PAGE 1: GUIDELINES (OPTIONAL IN COMBINED) ================= */}
      {includeGuidelines && (
        <CitDoubleFrontPage
          id="cit-guidelines"
          pageNumber="1"
          hiddenInSingle={isHidden('cit-guidelines')}
        >
          <div className="px-3 pt-4 pb-2 space-y-3.5 text-[10.8pt] leading-[1.48]">
            <div className="text-center font-bold text-[12.8pt] leading-[1.35]">
              <div>{meta.institutionName},</div>
              <div>BENGALURU – 560036</div>
            </div>

            <div className="text-center font-bold underline text-[11.2pt] pt-1">
              Guidelines for the Preparation of Community Project Report ({meta.courseCode || '1BCP308'})
            </div>

            <ol className="list-decimal pl-6 space-y-2.5 text-justify">
              <li>
                Project <strong>report should be typed (Times New Roman style)</strong> neatly on
                one side of the paper with <strong>1.5 line spacing</strong> on an{' '}
                <strong className="bg-[#FEF08A] px-0.5">A4 size paper</strong>.{' '}
                <strong>The margins</strong> should be Left-1.25&quot;, Right-1&quot;, and Top &amp;
                Bottom-0.75&quot;.
              </li>
              <li>
                <strong className="bg-[#FEF08A] px-0.5">
                  The Report should be soft bounded with Department color. The use of plastic sheet
                  for front page is strictly prohibited.
                </strong>
              </li>
              <li>
                Abstract should not be more than one Page. Briefly state the community problem,
                objective, approach, solution/intervention, major outcome and societal benefit
                (approximately 200–300 words).
              </li>
              <li>
                Sequence of pages to be followed as:
                <ol className="list-decimal pl-6 mt-1.5 space-y-0.5 text-[10.5pt]">
                  <li>Cover Page</li>
                  <li>Certificate</li>
                  <li>Declaration</li>
                  <li>Acknowledgment</li>
                  <li>Abstract</li>
                  <li>Table of Contents</li>
                  <li>List of Figures</li>
                  <li>List of Tables</li>
                  <li>List of Abbreviations</li>
                </ol>
                <div className="mt-2.5 space-y-0.5 text-[10.5pt] pl-2">
                  <div>Chapter 1 &nbsp;Introduction</div>
                  <div>Chapter 2 &nbsp;Literature Review and Baseline Study</div>
                  <div>Chapter 3 &nbsp;Requirements and Feasibility Analysis</div>
                  <div>Chapter 4 &nbsp;System Design and Methodology</div>
                  <div>Chapter 5 &nbsp;Implementation</div>
                  <div>Chapter 6 &nbsp;Results, Community Impact and Sustainability</div>
                  <div>Chapter 7 &nbsp;Conclusion and Future Enhancements</div>
                </div>
                <div className="mt-2.5 text-[10.5pt] pl-2">
                  References (At least 15 Papers) · SDG Mapping · Appendices I–III
                </div>
              </li>
            </ol>

            <div className="pt-2 text-[10.3pt] space-y-1">
              <div>Note:</div>
              <ul className="list-disc pl-8 space-y-0.5">
                <li>Total number of pages 25 – 30 pages (Approx.)</li>
                <li>All the references should be cited in the report</li>
                <li>Serial number 6 – 9, you can hide the table lines.</li>
              </ul>
            </div>
          </div>
        </CitDoubleFrontPage>
      )}

      {/* ================= COVER PAGE (UNNUMBERED) ================= */}
      <CitDoubleFrontPage id="cit-cover" hiddenInSingle={isHidden('cit-cover')}>
        <div className="flex flex-col justify-between h-full py-2 text-center">
          {/* Header with CITech (Left) and VTU (Right) matching Part A p. 2 */}
          <div className="pt-1">
            <div className="grid grid-cols-[28mm_1fr_24mm] items-center gap-2">
              <img
                src="/assets/report/citech-logo.png"
                alt="Cambridge Institute of Technology Emblem"
                className="w-[28mm] h-[22mm] object-contain mx-auto"
              />
              <div className="leading-[1.3]">
                <div className="text-[13.5pt] font-bold text-cit-purple tracking-[0.01em] whitespace-nowrap">
                  {meta.institutionName}
                </div>
                <div className="text-[12pt] font-bold text-black mt-0.5">
                  BENGALURU – 560036
                </div>
                <div className="text-[10.8pt] text-black mt-0.5">
                  {meta.autonomousLine}
                </div>
              </div>
              <img
                src="/assets/report/vtu-logo.png"
                alt="VTU Emblem"
                className="w-[22mm] h-[26mm] object-contain mx-auto"
              />
            </div>
            <div className="text-[9.4pt] font-semibold text-[#9B0000] uppercase tracking-[0.02em] mt-2">
              (AFFILIATED TO VISVESVARAYA TECHNOLOGICAL UNIVERSITY, BELAGAVI – 590018)
            </div>
          </div>

          {/* Title & Programme */}
          <div className="space-y-3 px-4">
            <div className="text-[12.2pt] font-bold text-black leading-[1.38]">
              <div>Project Report</div>
              <div>on</div>
            </div>
            <h1 className="text-[15.2pt] font-bold uppercase leading-[1.4] text-black tracking-[0.01em]">
              {meta.projectTitle}
            </h1>

            <div className="pt-4 space-y-1.5 text-[11.2pt]">
              <div>
                Submitted in partial fulfillment of the requirements for the{' '}
                <strong>{meta.semesterLabel} Semester</strong>
              </div>
              <div className="font-bold text-cit-purple text-[11.6pt]">
                Community Project / Societal Project [{meta.courseCode || '1BCP308'}]
              </div>
              <div className="font-bold text-black text-[11.8pt]">{meta.degreeName}</div>
              <div>in</div>
              <div className="font-bold text-cit-purple text-[11.6pt]">
                {meta.programmeName || 'Computer Science and Engineering'}
              </div>
              <div className="pt-1">by</div>
            </div>

            <div className="space-y-1.5 pt-1 text-[11.4pt] font-bold text-[#1F2E5C]">
              {displayStudents.map((st, idx) => (
                <div key={`${st.usn}-${idx}`}>
                  {st.name} {st.usn ? `(${st.usn})` : ''}
                </div>
              ))}
            </div>

            <div className="pt-6 space-y-1 text-[11pt]">
              <div className="font-bold text-black">Under the Guidance of</div>
              <div className="font-bold text-[11.6pt] text-black pt-1">{formatGuideName(meta.guideName)}</div>
              <div className="text-[10.8pt] text-black">{meta.guideDesignation}</div>
            </div>
          </div>

          {/* Footer Department & Year */}
          <div className="pb-2 space-y-1">
            <div className="text-[11pt] uppercase text-black font-semibold">
              {meta.departmentLine}
            </div>
            <div className="text-[12.2pt] font-bold text-cit-purple tracking-[0.01em]">
              {meta.institutionName}
            </div>
            <div className="text-[11.2pt] font-bold text-cit-purple">
              K. R PURAM, BENGALURU – 560036
            </div>
            <div className="pt-3 text-[11.2pt] font-bold leading-[1.35]">
              <div className="text-cit-purple">Academic Year</div>
              <div className="text-[#5C1A1B] tabular-nums">{ayDisplay}</div>
            </div>
          </div>
        </div>
      </CitDoubleFrontPage>

      {/* ================= CERTIFICATE (II) ================= */}
      <CitDoubleFrontPage
        id="cit-cert"
        pageNumber="II"
        hiddenInSingle={isHidden('cit-cert')}
      >
        <div className="flex flex-col h-full justify-between py-2">
          <div>
            <div className="flex justify-center pt-1">
              <img
                src="/assets/report/citech-logo.png"
                alt="Cambridge Institute of Technology Emblem"
                className="w-[34mm] h-[26mm] object-contain"
              />
            </div>
            <div className="text-center text-[11.5pt] font-bold uppercase text-black mt-3">
              {meta.departmentLine}
            </div>
            <div className="text-center text-[14.5pt] font-bold tracking-[0.04em] text-black mt-4 mb-6">
              CERTIFICATE
            </div>

            <p className="text-[11.2pt] leading-[1.82] text-justify px-2">
              This is to certify that the project work entitled{' '}
              <strong>&ldquo;{meta.projectTitle}&rdquo;</strong> has been carried out by{' '}
              <strong>{inlineStudents}</strong>, bonafide student
              {pronoun.singular ? '' : 's'} of <strong>{meta.semesterLabel} Semester</strong> of{' '}
              <strong>{meta.departmentLine}</strong>, {meta.institutionName}, Bengaluru (an
              autonomous institution affiliated to{' '}
              <strong>Visvesvaraya Technological University, Belagavi</strong>), in partial
              fulfillment of the requirements of the course{' '}
              <strong>Community Project ({meta.courseCode || '1BCP308'})</strong> during the
              academic year <strong className="tabular-nums">{ayDisplay}</strong>.
            </p>
            <p className="text-[11.2pt] leading-[1.82] text-justify px-2 mt-3">
              It is certified that all corrections/suggestions indicated for internal assessment have
              been incorporated. The project report has been approved, as it satisfies the academic
              requirements of <strong>Community Project</strong>.
            </p>
          </div>

          <div className="px-3 pb-1 pt-12">
            {/* Guide & HOD (matching revised Part A: no Coordinator line) */}
            <div className="grid grid-cols-2 gap-12 text-[10.8pt] font-bold text-black">
              <div className="text-center">
                <div className="w-[52mm] border-t border-dashed border-black mx-auto mb-2" />
                <div>Signature of the Guide</div>
                <div className="font-normal text-[10pt] mt-0.5">{formatGuideName(meta.guideName)}</div>
              </div>
              <div className="text-center">
                <div className="w-[52mm] border-t border-dashed border-black mx-auto mb-2" />
                <div>Signature of the HOD</div>
                <div className="font-normal text-[10pt] mt-0.5">{meta.hodName}</div>
              </div>
            </div>

            {/* Director / Principal */}
            <div className="text-center text-[10.8pt] font-bold text-black mt-16">
              <div className="w-[58mm] border-t border-dashed border-black mx-auto mb-2" />
              <div>Signature of the Director/Principal</div>
              <div className="font-normal text-[10pt] mt-0.5">{meta.principalName}</div>
            </div>

            {/* Internal/External Viva */}
            <div className="mt-12">
              <div className="text-center text-[10.8pt] font-bold mb-5">
                Internal/External Viva
              </div>
              <div className="flex items-start justify-between text-[10.6pt] font-bold px-2">
                <div className="space-y-4">
                  <div>Name of the Examiners</div>
                  <div>1.</div>
                  <div>2.</div>
                </div>
                <div>Signature with date</div>
              </div>
            </div>
          </div>
        </div>
      </CitDoubleFrontPage>

      {/* ================= DECLARATION (III) ================= */}
      <CitDoubleFrontPage
        id="cit-decl"
        pageNumber="III"
        hiddenInSingle={isHidden('cit-decl')}
      >
        <div className="flex flex-col h-full py-6 px-3">
          <div className="text-center text-[14.8pt] font-bold tracking-[0.03em] mb-9">
            DECLARATION
          </div>

          <div className="space-y-6 text-[11.2pt] leading-[1.88] text-justify">
            <p>
              {pronoun.subject}, <strong>{inlineStudents}</strong>, student
              {pronoun.singular ? '' : 's'} of <strong>{meta.semesterLabel} semester</strong>,{' '}
              {meta.departmentLine}, {meta.institutionName}, Bengaluru hereby declare that the
              project entitled <strong>&ldquo;{meta.projectTitle}&rdquo;</strong> has been carried
              out by {pronoun.object} and submitted in partial fulfillment of the course
              requirements of{' '}
              <strong>Community Project ({meta.courseCode || '1BCP308'})</strong> of{' '}
              <strong>{meta.semesterLabel} semester {meta.degreeName}</strong> in{' '}
              <strong>{meta.programmeName || 'Computer Science and Engineering'}</strong>,{' '}
              {meta.institutionName}, Bengaluru (an autonomous college under{' '}
              <strong>Visvesvaraya Technological University, Belagavi</strong>), during the academic
              year <strong className="tabular-nums">{ayDisplay}</strong>.
            </p>
            <p>
              {pronoun.subject} also declare that, to the best of {pronoun.possessive} knowledge and
              belief, the work reported here does not form part of any other report on the basis of
              which a degree or award was conferred on an earlier occasion on this by any other
              student.
            </p>
          </div>

          <div className="mt-20 flex items-start justify-between text-[11pt] px-1">
            <div className="space-y-3 pt-4">
              <div>
                Date: {meta.submissionDate ? meta.submissionDate : '__________________'}
              </div>
              <div>Place: {meta.submissionPlace}</div>
            </div>
            <div className="min-w-[240px] text-center font-bold space-y-6">
              {displayStudents.map((st, idx) => (
                <div key={`${st.usn}-${idx}`} className="pt-4 leading-[1.35]">
                  <div className="w-[48mm] border-t border-dotted border-slate-500 mx-auto mb-1.5" />
                  <div>{st.name}</div>
                  {st.usn && <div className="font-semibold text-[10.2pt]">({st.usn})</div>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </CitDoubleFrontPage>

      {/* ================= ACKNOWLEDGEMENT (IV) ================= */}
      <CitDoubleFrontPage
        id="cit-ack"
        pageNumber="IV"
        hiddenInSingle={isHidden('cit-ack')}
      >
        <div className="flex flex-col h-full py-5 px-3">
          <div className="text-center text-[14.8pt] font-bold tracking-[0.03em] mb-7">
            ACKNOWLEDGEMENT
          </div>

          <div className="space-y-4.5 text-[11pt] leading-[1.74] text-justify">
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
              out this community project work and shape {pronoun.possessive} career
              {pronoun.singular ? '' : 's'}.
            </p>
            <p>
              {pronoun.subject} express {pronoun.possessive} sincere gratitude to{' '}
              <strong>{meta.hodName}</strong>, HOD, Dept. of Computer Science and Engineering,
              CITech, Bengaluru, for stimulating guidance, continuous encouragement, and motivation
              throughout the course of this work.
            </p>
            <p>
              {pronoun.subject} extend {pronoun.possessive} heartfelt thanks to{' '}
              <strong>{formatGuideName(meta.guideName)}</strong>, {meta.guideDesignation}, Dept. of CSE, CITech, for
              guidance and technical direction in completing SchemeMatch for Community Project (
              {meta.courseCode || '1BCP308'}).
            </p>
            <p>
              Finally, to all {pronoun.possessive} friends, classmates, and parents who stood by{' '}
              {pronoun.object} throughout dataset verification, bilingual review, and testing,{' '}
              {pronoun.subject.toLowerCase()} remain deeply grateful.
            </p>
          </div>

          <div className="mt-auto pt-8 self-end min-w-[240px] text-center text-[10.8pt] font-bold space-y-3">
            {displayStudents.map((st, idx) => (
              <div key={`${st.usn}-${idx}`} className="leading-[1.35]">
                <div>{st.name}</div>
                {st.usn && <div className="font-semibold text-[10.2pt]">({st.usn})</div>}
              </div>
            ))}
          </div>
        </div>
      </CitDoubleFrontPage>

      {/* ================= ABSTRACT (V) ================= */}
      <CitDoubleFrontPage
        id="cit-abstract"
        pageNumber="V"
        hiddenInSingle={isHidden('cit-abstract')}
      >
        <div className="py-6 px-3">
          <div className="text-center text-[14.8pt] font-bold tracking-[0.03em] mb-8">
            ABSTRACT
          </div>
          <div className="text-[11.2pt] leading-[1.82] text-justify whitespace-pre-line">
            {meta.abstractText}
          </div>
        </div>
      </CitDoubleFrontPage>

      {/* ================= TABLE OF CONTENTS (VI) ================= */}
      <CitDoubleFrontPage
        id="cit-toc"
        pageNumber="VI"
        hiddenInSingle={isHidden('cit-toc')}
      >
        <div className="py-2 px-1">
          <div className="text-center text-[14.2pt] font-bold tracking-[0.02em] mb-4">
            TABLE OF CONTENTS
          </div>

          <table className="report-table text-[8.8pt] leading-[1.32] [&_th]:py-1.5 [&_th]:px-2 [&_td]:py-1.2 [&_td]:px-2">
            <thead>
              <tr>
                <th className="w-[88px]">Chapter No</th>
                <th>CHAPTER NAME</th>
                <th className="w-[68px] text-center">PAGE NO</th>
              </tr>
            </thead>
            <tbody>
              {CIT_TOC_PAGE_1.map((row, idx) => (
                <tr key={`${row.title}-${idx}`}>
                  <td className="font-bold whitespace-nowrap">{row.chapter}</td>
                  <td className={row.isSubItem ? 'pl-4 text-[8.4pt]' : 'font-bold'}>
                    {renderLink(row.targetId, row.title)}
                  </td>
                  <td className="text-center tabular-nums whitespace-nowrap">{row.pageNo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CitDoubleFrontPage>

      {/* ================= TABLE OF CONTENTS (VII) ================= */}
      <CitDoubleFrontPage
        id="cit-toc-p2"
        pageNumber="VII"
        hiddenInSingle={isHidden('cit-toc-p2')}
      >
        <div className="py-2 px-1">
          <div className="text-center text-[12pt] font-bold tracking-[0.02em] mb-4 text-slate-700">
            TABLE OF CONTENTS (Continued)
          </div>

          <table className="report-table text-[9.2pt] leading-[1.45]">
            <thead>
              <tr>
                <th className="w-[96px]">Chapter No</th>
                <th>CHAPTER NAME</th>
                <th className="w-[74px] text-center">PAGE NO</th>
              </tr>
            </thead>
            <tbody>
              {CIT_TOC_PAGE_2.map((row, idx) => (
                <tr key={`${row.title}-${idx}`}>
                  <td className="font-bold whitespace-nowrap">{row.chapter}</td>
                  <td className={row.isSubItem ? 'pl-4' : 'font-bold'}>
                    {renderLink(row.targetId, row.title)}
                  </td>
                  <td className="text-center tabular-nums whitespace-nowrap">{row.pageNo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CitDoubleFrontPage>

      {/* ================= LIST OF FIGURES (VIII) ================= */}
      <CitDoubleFrontPage
        id="cit-lof"
        pageNumber="VIII"
        hiddenInSingle={isHidden('cit-lof')}
      >
        <div className="py-4 px-2">
          <div className="text-center text-[14.2pt] font-bold tracking-[0.02em] mb-6">
            LIST OF FIGURES
          </div>

          <table className="report-table text-[9.2pt] leading-[1.36]">
            <thead>
              <tr>
                <th className="w-[68px] text-center">Fig. No</th>
                <th>Figure Name</th>
                <th className="w-[70px] text-center">Page No</th>
              </tr>
            </thead>
            <tbody>
              {CIT_LIST_OF_FIGURES.map((fig) => (
                <tr key={fig.number}>
                  <td className="text-center font-semibold tabular-nums">{fig.number}</td>
                  <td>{renderLink(fig.targetId, fig.name)}</td>
                  <td className="text-center tabular-nums">{fig.pageNo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CitDoubleFrontPage>

      {/* ================= LIST OF TABLES (IX) ================= */}
      <CitDoubleFrontPage
        id="cit-lot"
        pageNumber="IX"
        hiddenInSingle={isHidden('cit-lot')}
      >
        <div className="py-4 px-2">
          <div className="text-center text-[14.2pt] font-bold tracking-[0.02em] mb-6">
            LIST OF TABLES
          </div>

          <table className="report-table text-[9.2pt] leading-[1.36]">
            <thead>
              <tr>
                <th className="w-[74px] text-center">Table No.</th>
                <th>Table Name</th>
                <th className="w-[72px] text-center">Page No.</th>
              </tr>
            </thead>
            <tbody>
              {CIT_LIST_OF_TABLES.map((tbl) => (
                <tr key={tbl.number}>
                  <td className="text-center font-semibold tabular-nums">{tbl.number}</td>
                  <td>{renderLink(tbl.targetId, tbl.name)}</td>
                  <td className="text-center tabular-nums">{tbl.pageNo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CitDoubleFrontPage>

      {/* ================= LIST OF ABBREVIATIONS (X) ================= */}
      <CitDoubleFrontPage
        id="cit-abbr"
        pageNumber="X"
        hiddenInSingle={isHidden('cit-abbr')}
      >
        <div className="flex flex-col h-full py-2 px-0.5">
          <div>
            <div className="text-center text-[14.2pt] font-bold tracking-[0.02em] mb-4">
              LIST OF ABBREVIATIONS
            </div>

            <table className="report-table report-table-compact">
              <thead>
                <tr>
                  <th className="w-[28px] text-center">S.No</th>
                  <th className="w-[62px]">Abbr.</th>
                  <th>Full Form</th>
                  <th className="w-[28px] text-center">S.No</th>
                  <th className="w-[62px]">Abbr.</th>
                  <th>Full Form</th>
                </tr>
              </thead>
              <tbody>
                {leftAbbr.map((left, idx) => {
                  const right = rightAbbr[idx];
                  return (
                    <tr key={left.abbr}>
                      <td className="text-center tabular-nums">{idx + 1}</td>
                      <td className="font-bold whitespace-nowrap">{left.abbr}</td>
                      <td>{left.fullForm}</td>
                      <td className="text-center tabular-nums">
                        {right ? leftAbbr.length + idx + 1 : ''}
                      </td>
                      <td className="font-bold whitespace-nowrap">{right?.abbr ?? ''}</td>
                      <td>{right?.fullForm ?? ''}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-auto pt-2 px-2 text-[#C00000] text-[9pt] leading-[1.42]">
            <div className="font-bold underline mb-1">Instructions</div>
            <ol className="list-decimal pl-5 space-y-0.5">
              <li>Include all technical abbreviations and acronyms used in the project report.</li>
              <li>
                Arrange the abbreviations in <strong>alphabetical order (A–Z)</strong>.
              </li>
              <li>Provide the correct full form for each abbreviation.</li>
              <li>Avoid including abbreviations that are not used in the report.</li>
            </ol>
          </div>
        </div>
      </CitDoubleFrontPage>
    </>
  );
};
