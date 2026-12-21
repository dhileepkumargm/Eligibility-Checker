import React from 'react';
import type { ReportMetricsSnapshot } from '../utils/reportPagination';

const SVG_FONT = { fontFamily: '"Times New Roman", Georgia, serif' };

export const SystemBlockDiagram: React.FC = () => {
  return (
    <svg
      viewBox="0 0 740 246"
      width="100%"
      className="block mx-auto"
      role="img"
      aria-label="SchemeMatch System Overview Diagram"
      xmlns="http://www.w3.org/2000/svg"
      style={SVG_FONT}
    >
      <rect x="2" y="2" width="736" height="242" fill="#FFFFFF" stroke="#475569" strokeWidth="1" />
      <rect x="2" y="2" width="736" height="27" fill="#F1F5F9" stroke="#475569" strokeWidth="0.8" />
      <text x="370" y="20" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill="#0F172A">
        SchemeMatch — How the Application Works on the Student&apos;s Device
      </text>

      {/* Row 1 */}
      <rect x="20" y="48" width="136" height="72" rx="4" fill="#EFF6FF" stroke="#1F4E79" strokeWidth="1.4" />
      <text x="88" y="67" textAnchor="middle" fontSize="10.2" fontWeight="bold" fill="#1F4E79">1. Student Details</text>
      <text x="88" y="83" textAnchor="middle" fontSize="8.8" fill="#1E293B">Education · Category</text>
      <text x="88" y="95" textAnchor="middle" fontSize="8.8" fill="#1E293B">Income · Gender · Hostel</text>
      <text x="88" y="107" textAnchor="middle" fontSize="8.8" fill="#1E293B">State · Marks · Disability</text>

      <line x1="156" y1="84" x2="178" y2="84" stroke="#334155" strokeWidth="1.4" />
      <polygon points="178,80 186,84 178,88" fill="#334155" />

      <rect x="186" y="48" width="136" height="72" rx="4" fill="#F8FAFC" stroke="#475569" strokeWidth="1.4" />
      <text x="254" y="67" textAnchor="middle" fontSize="10.2" fontWeight="bold" fill="#0F172A">2. Verified Schemes</text>
      <text x="254" y="83" textAnchor="middle" fontSize="8.8" fill="#1E293B">20 Official Schemes</text>
      <text x="254" y="95" textAnchor="middle" fontSize="8.8" fill="#1E293B">SSP · NSP · Seva Sindhu</text>
      <text x="254" y="107" textAnchor="middle" fontSize="8.8" fill="#1E293B">English &amp; Kannada Rules</text>

      <line x1="322" y1="84" x2="344" y2="84" stroke="#334155" strokeWidth="1.4" />
      <polygon points="344,80 352,84 344,88" fill="#334155" />

      <rect x="352" y="48" width="150" height="72" rx="4" fill="#ECFDF5" stroke="#065F46" strokeWidth="1.4" />
      <text x="427" y="67" textAnchor="middle" fontSize="10.2" fontWeight="bold" fill="#065F46">3. Rule Checker</text>
      <text x="427" y="83" textAnchor="middle" fontSize="8.8" fill="#1E293B">9 Clear Rule Checks</text>
      <text x="427" y="95" textAnchor="middle" fontSize="8.8" fill="#1E293B">Safe Income Limit Check</text>
      <text x="427" y="107" textAnchor="middle" fontSize="8.8" fill="#1E293B">Shows Why It Matched</text>

      <line x1="502" y1="84" x2="524" y2="84" stroke="#334155" strokeWidth="1.4" />
      <polygon points="524,80 532,84 524,88" fill="#334155" />

      <rect x="532" y="48" width="188" height="72" rx="4" fill="#FFFBEB" stroke="#92400E" strokeWidth="1.4" />
      <text x="626" y="67" textAnchor="middle" fontSize="10.2" fontWeight="bold" fill="#92400E">4. Deadline Sorter</text>
      <text x="626" y="83" textAnchor="middle" fontSize="8.8" fill="#1E293B">Closing-Soon Listed First</text>
      <text x="626" y="95" textAnchor="middle" fontSize="8.8" fill="#1E293B">Rolling &amp; Closed Alerts</text>
      <text x="626" y="107" textAnchor="middle" fontSize="8.8" fill="#1E293B">Search, Filter &amp; Sort Tools</text>

      <line x1="626" y1="120" x2="626" y2="148" stroke="#334155" strokeWidth="1.4" />
      <polygon points="622,148 626,156 630,148" fill="#334155" />

      {/* Row 2 */}
      <rect x="506" y="156" width="214" height="60" rx="4" fill="#EFF6FF" stroke="#1F4E79" strokeWidth="1.2" />
      <text x="613" y="176" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#1F4E79">5. Bilingual View (EN / KN)</text>
      <text x="613" y="191" textAnchor="middle" fontSize="8.6" fill="#1E293B">Result Cards · Summary Totals</text>
      <text x="613" y="203" textAnchor="middle" fontSize="8.6" fill="#1E293B">Academic Guides &amp; Portal Links</text>

      <line x1="506" y1="186" x2="478" y2="186" stroke="#334155" strokeWidth="1.4" />
      <polygon points="478,182 470,186 478,190" fill="#334155" />

      <rect x="258" y="156" width="212" height="60" rx="4" fill="#F8FAFC" stroke="#475569" strokeWidth="1.2" />
      <text x="364" y="176" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0F172A">6. Saved Checklist &amp; Sharing</text>
      <text x="364" y="191" textAnchor="middle" fontSize="8.6" fill="#1E293B">14-Document Readiness List</text>
      <text x="364" y="203" textAnchor="middle" fontSize="8.6" fill="#1E293B">Saved List &amp; Shareable Link</text>

      <line x1="258" y1="186" x2="230" y2="186" stroke="#334155" strokeWidth="1.4" />
      <polygon points="230,182 222,186 230,190" fill="#334155" />

      <rect x="20" y="156" width="202" height="60" rx="4" fill="#FDF2F2" stroke="#9B0000" strokeWidth="1.2" />
      <text x="121" y="176" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#9B0000">7. Apply &amp; Print</text>
      <text x="121" y="191" textAnchor="middle" fontSize="8.6" fill="#1E293B">Direct Official Portal Links</text>
      <text x="121" y="203" textAnchor="middle" fontSize="8.6" fill="#1E293B">A4 Printable Summary Sheet</text>

      <text x="370" y="234" textAnchor="middle" fontSize="8.4" fill="#475569" fontStyle="italic">
        Runs 100% Inside the Browser — No Login, No Server Storage, No Personal Data Collected
      </text>
    </svg>
  );
};

export const RuleEvaluationFlowDiagram: React.FC = () => {
  return (
    <svg
      viewBox="0 0 680 250"
      width="100%"
      className="block mx-auto"
      role="img"
      aria-label="Simple Step-by-Step Rule Checking Flow Diagram"
      xmlns="http://www.w3.org/2000/svg"
      style={SVG_FONT}
    >
      <rect x="2" y="2" width="676" height="246" fill="#FFFFFF" stroke="#475569" strokeWidth="1" />
      <rect x="2" y="2" width="676" height="26" fill="#F1F5F9" stroke="#475569" strokeWidth="0.8" />
      <text x="340" y="19" textAnchor="middle" fontSize="11.2" fontWeight="bold" fill="#0F172A">
        Step-by-Step Eligibility Check for Each Scholarship Scheme
      </text>

      {[
        { x: 24, title: 'Step 1: Course', sub: 'Same study level?' },
        { x: 152, title: 'Step 2: Category', sub: 'Eligible group?' },
        { x: 280, title: 'Step 3: Income', sub: 'Within limit?' },
        { x: 408, title: 'Step 4: Stay', sub: 'Gender & hostel' },
        { x: 536, title: 'Step 5: Special', sub: 'Marks, PwD, job' },
      ].map((g, i) => (
        <g key={g.title}>
          <rect x={g.x} y="46" width="114" height="50" rx="4" fill="#EFF6FF" stroke="#1F4E79" strokeWidth="1.2" />
          <text x={g.x + 57} y="67" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#1F4E79">{g.title}</text>
          <text x={g.x + 57} y="83" textAnchor="middle" fontSize="8.8" fill="#1E293B">{g.sub}</text>
          {i < 4 && (
            <>
              <line x1={g.x + 114} y1="71" x2={g.x + 123} y2="71" stroke="#334155" strokeWidth="1.2" />
              <polygon points={`${g.x + 123},68 ${g.x + 128},71 ${g.x + 123},74`} fill="#334155" />
            </>
          )}
          <line x1={g.x + 57} y1="96" x2={g.x + 57} y2="142" stroke="#9B0000" strokeWidth="1" strokeDasharray="3 2" />
          <text x={g.x + 63} y="124" fontSize="7.9" fill="#9B0000">No</text>
        </g>
      ))}

      <rect x="24" y="142" width="626" height="38" rx="4" fill="#FDF2F2" stroke="#9B0000" strokeWidth="1.2" />
      <text x="337" y="159" textAnchor="middle" fontSize="9.7" fontWeight="bold" fill="#9B0000">
        Record Clear Reason in English &amp; Kannada → Mark as Not Matched
      </text>
      <text x="337" y="172" textAnchor="middle" fontSize="8.3" fill="#475569">
        Students can still open &ldquo;Show All 20&rdquo; to see the exact rule that excluded a scheme
      </text>

      <line x1="593" y1="96" x2="593" y2="206" stroke="#065F46" strokeWidth="1.3" />
      <line x1="593" y1="206" x2="496" y2="206" stroke="#065F46" strokeWidth="1.3" />
      <polygon points="496,202 488,206 496,210" fill="#065F46" />
      <text x="546" y="200" textAnchor="middle" fontSize="8.2" fontWeight="bold" fill="#065F46">All Checks Yes</text>

      <rect x="114" y="192" width="374" height="44" rx="4" fill="#ECFDF5" stroke="#065F46" strokeWidth="1.4" />
      <text x="301" y="211" textAnchor="middle" fontSize="9.9" fontWeight="bold" fill="#065F46">
        Matched! Show Annual Support, Deadline Alert &amp; Document List
      </text>
      <text x="301" y="225" textAnchor="middle" fontSize="8.3" fill="#1E293B">
        Uses hosteller amount when eligible · Marks closing-soon dates · Links official portal
      </text>
    </svg>
  );
};

export const ComponentArchitectureDiagram: React.FC = () => {
  return (
    <svg
      viewBox="0 0 700 228"
      width="100%"
      className="block mx-auto"
      role="img"
      aria-label="SchemeMatch Module Layout Diagram"
      xmlns="http://www.w3.org/2000/svg"
      style={SVG_FONT}
    >
      <rect x="2" y="2" width="696" height="224" fill="#FFFFFF" stroke="#475569" strokeWidth="1" />
      <rect x="2" y="2" width="696" height="26" fill="#F1F5F9" stroke="#475569" strokeWidth="0.8" />
      <text x="350" y="19" textAnchor="middle" fontSize="11.2" fontWeight="bold" fill="#0F172A">
        Simple Building Blocks of the SchemeMatch Web Application
      </text>

      <rect x="235" y="42" width="230" height="40" rx="4" fill="#0F172A" />
      <text x="350" y="59" textAnchor="middle" fontSize="10.2" fontWeight="bold" fill="#FFFFFF">Main App Shell &amp; State</text>
      <text x="350" y="73" textAnchor="middle" fontSize="8.2" fill="#E2E8F0">Selected Profile · Language · Active Page</text>

      <line x1="350" y1="82" x2="350" y2="102" stroke="#334155" strokeWidth="1.2" />
      <line x1="88" y1="102" x2="612" y2="102" stroke="#334155" strokeWidth="1.2" />
      {[88, 262, 438, 612].map((cx) => (
        <line key={cx} x1={cx} y1="102" x2={cx} y2="116" stroke="#334155" strokeWidth="1.2" />
      ))}

      <rect x="20" y="116" width="136" height="46" rx="4" fill="#EFF6FF" stroke="#1F4E79" strokeWidth="1.2" />
      <text x="88" y="135" textAnchor="middle" fontSize="9.3" fontWeight="bold" fill="#1F4E79">Header &amp; Footer</text>
      <text x="88" y="149" textAnchor="middle" fontSize="8.1" fill="#1E293B">Tabs · Language Switch</text>

      <rect x="190" y="116" width="144" height="46" rx="4" fill="#ECFDF5" stroke="#065F46" strokeWidth="1.2" />
      <text x="262" y="135" textAnchor="middle" fontSize="9.3" fontWeight="bold" fill="#065F46">Eligibility Checker</text>
      <text x="262" y="149" textAnchor="middle" fontSize="8.1" fill="#1E293B">Form · Cards · Checklist</text>

      <rect x="366" y="116" width="144" height="46" rx="4" fill="#FFFBEB" stroke="#92400E" strokeWidth="1.2" />
      <text x="438" y="135" textAnchor="middle" fontSize="9.3" fontWeight="bold" fill="#92400E">Academic Guides</text>
      <text x="438" y="149" textAnchor="middle" fontSize="8.1" fill="#1E293B">Deadlines · OTR · Info</text>

      <rect x="540" y="116" width="140" height="46" rx="4" fill="#FDF2F2" stroke="#9B0000" strokeWidth="1.2" />
      <text x="610" y="135" textAnchor="middle" fontSize="9.3" fontWeight="bold" fill="#9B0000">Print &amp; Summary</text>
      <text x="610" y="149" textAnchor="middle" fontSize="8.1" fill="#1E293B">A4 Student Checklist</text>

      <line x1="262" y1="162" x2="262" y2="180" stroke="#64748B" strokeWidth="1" strokeDasharray="3 2" />
      <line x1="438" y1="162" x2="438" y2="180" stroke="#64748B" strokeWidth="1" strokeDasharray="3 2" />
      <line x1="610" y1="162" x2="610" y2="180" stroke="#64748B" strokeWidth="1" strokeDasharray="3 2" />

      <rect x="20" y="180" width="660" height="34" rx="4" fill="#F8FAFC" stroke="#475569" strokeWidth="1" />
      <text x="350" y="195" textAnchor="middle" fontSize="9.2" fontWeight="bold" fill="#0F172A">
        Shared Offline Data &amp; Matching Rules (Saved Locally in Browser)
      </text>
      <text x="350" y="207" textAnchor="middle" fontSize="8.2" fill="#475569">
        20 Verified Schemes · 14 Required Documents · English &amp; Kannada Text · Browser Checkmarks &amp; Share Link
      </text>
    </svg>
  );
};

export const DocumentReadinessFlowDiagram: React.FC = () => {
  const steps = [
    { title: '1. Enter Details', sub: 'Pick 9 simple options\n(no account needed)', bg: '#EFF6FF', stroke: '#1F4E79' },
    { title: '2. View Matches', sub: 'See eligible schemes\n& clear reasons', bg: '#ECFDF5', stroke: '#065F46' },
    { title: '3. Tick Papers', sub: 'Mark ready items from\n14 common documents', bg: '#FFFBEB', stroke: '#92400E' },
    { title: '4. Print or Share', sub: 'Save A4 checklist or\ncopy shareable link', bg: '#F8FAFC', stroke: '#475569' },
    { title: '5. Apply Officially', sub: 'Submit directly on\nSSP, NSP or Seva Sindhu', bg: '#FDF2F2', stroke: '#9B0000' },
  ];

  return (
    <svg
      viewBox="0 0 700 108"
      width="100%"
      className="block mx-auto"
      role="img"
      aria-label="5-Step Student Journey Flow Diagram"
      xmlns="http://www.w3.org/2000/svg"
      style={SVG_FONT}
    >
      <rect x="2" y="2" width="696" height="104" fill="#FFFFFF" stroke="#64748B" strokeWidth="0.9" />
      {steps.map((step, i) => {
        const x = 14 + i * 136;
        const lines = step.sub.split('\n');
        return (
          <g key={step.title}>
            <rect x={x} y="18" width="122" height="58" rx="4" fill={step.bg} stroke={step.stroke} strokeWidth="1.25" />
            <text x={x + 61} y="37" textAnchor="middle" fontSize="9.3" fontWeight="bold" fill={step.stroke}>
              {step.title}
            </text>
            <text x={x + 61} y="52" textAnchor="middle" fontSize="8" fill="#1E293B">
              {lines[0]}
            </text>
            <text x={x + 61} y="64" textAnchor="middle" fontSize="8" fill="#1E293B">
              {lines[1]}
            </text>
            {i < steps.length - 1 && (
              <>
                <line x1={x + 122} y1="47" x2={x + 131} y2="47" stroke="#334155" strokeWidth="1.3" />
                <polygon points={`${x + 131},44 ${x + 136},47 ${x + 131},50`} fill="#334155" />
              </>
            )}
          </g>
        );
      })}
      <text x="350" y="95" textAnchor="middle" fontSize="8.3" fill="#475569" fontStyle="italic">
        Students move smoothly from checking eligibility to applying with complete documents in under two minutes
      </text>
    </svg>
  );
};

export const ProjectTimelineGanttChart: React.FC = () => {
  const phases = [
    { label: 'Problem Study & Circular Audit', start: 0, span: 2, color: '#1F4E79' },
    { label: 'Requirements & Scheme Rules', start: 2, span: 2, color: '#1F4E79' },
    { label: 'Matching Logic & Bilingual UI', start: 4, span: 3, color: '#065F46' },
    { label: 'Academic Guides & Checklists', start: 7, span: 2, color: '#065F46' },
    { label: 'Testing & Mobile Checks', start: 9, span: 2, color: '#92400E' },
    { label: 'Report & Final Demonstration', start: 11, span: 1, color: '#9B0000' },
  ];
  const chartLeft = 205;
  const chartWidth = 410;
  const weekW = chartWidth / 12;

  return (
    <svg
      viewBox="0 0 640 184"
      width="100%"
      className="block mx-auto"
      role="img"
      aria-label="12-Week Project Plan Gantt Chart"
      xmlns="http://www.w3.org/2000/svg"
      style={SVG_FONT}
    >
      <rect x="2" y="2" width="636" height="180" fill="#FFFFFF" stroke="#64748B" strokeWidth="0.9" />
      <text x="320" y="20" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#0F172A">
        12-Week Community Project Plan (Gantt Chart)
      </text>

      {Array.from({ length: 13 }, (_, w) => {
        const x = chartLeft + w * weekW;
        return (
          <g key={w}>
            <line x1={x} y1="30" x2={x} y2="152" stroke={w === 0 ? '#0F172A' : '#E2E8F0'} strokeWidth={w === 0 ? 1 : 0.8} />
            {w < 12 && (
              <text x={x + weekW / 2} y="164" textAnchor="middle" fontSize="8" fill="#334155">
                W{w + 1}
              </text>
            )}
          </g>
        );
      })}
      <line x1={chartLeft} y1="152" x2={chartLeft + chartWidth} y2="152" stroke="#0F172A" strokeWidth="1" />

      {phases.map((p, idx) => {
        const y = 36 + idx * 18.5;
        const bx = chartLeft + p.start * weekW + 1;
        const bw = p.span * weekW - 2;
        return (
          <g key={p.label}>
            <text x={chartLeft - 8} y={y + 10.5} textAnchor="end" fontSize="8.6" fill="#0F172A">
              {p.label}
            </text>
            <rect x={bx} y={y + 1.5} width={bw} height={12} rx="2" fill={p.color} />
          </g>
        );
      })}

      <text x={chartLeft + chartWidth / 2} y="176" textAnchor="middle" fontSize="8.1" fill="#475569">
        Timeline by Project Week (Weeks 1 to 12)
      </text>
    </svg>
  );
};

export const IncomeBandChart: React.FC = () => {
  const limits = [
    { label: 'Below ₹1.0 Lakh', maxLakh: 1.0, note: 'Qualifies for all capped schemes', color: '#065F46' },
    { label: '₹1.0 – ₹2.5 Lakh', maxLakh: 2.5, note: 'SSP SC / ST / Vidyasiri & Minority limit', color: '#1F4E79' },
    { label: '₹2.5 – ₹5.0 Lakh', maxLakh: 5.0, note: 'Mid-tier state & central merit aid', color: '#92400E' },
    { label: '₹5.0 – ₹8.0 Lakh', maxLakh: 8.0, note: 'AICTE Pragati, Saksham & Swanath limit', color: '#7C2D12' },
    { label: 'Above ₹8.0 Lakh', maxLakh: 9.6, note: 'No-cap schemes only (e.g. Yuva Nidhi)', color: '#64748B' },
  ];
  const barLeft = 148;
  const maxBarW = 265;

  return (
    <svg
      viewBox="0 0 640 176"
      width="100%"
      className="block mx-auto"
      role="img"
      aria-label="Family Income Bands Compared Against Scholarship Limits"
      xmlns="http://www.w3.org/2000/svg"
      style={SVG_FONT}
    >
      <rect x="2" y="2" width="636" height="172" fill="#FFFFFF" stroke="#64748B" strokeWidth="0.9" />
      <text x="320" y="21" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#0F172A">
        Annual Family Income Bands &amp; Major Scholarship Eligibility Limits
      </text>

      {[2.5, 8.0].map((mark) => {
        const mx = barLeft + (mark / 9.6) * maxBarW;
        return (
          <line key={mark} x1={mx} y1="30" x2={mx} y2="148" stroke="#9B0000" strokeWidth="0.9" strokeDasharray="3 2" />
        );
      })}

      {limits.map((row, idx) => {
        const y = 36 + idx * 22;
        const bw = (row.maxLakh / 9.6) * maxBarW;
        return (
          <g key={row.label}>
            <text x={barLeft - 8} y={y + 11.5} textAnchor="end" fontSize="8.8" fontWeight="bold" fill="#0F172A">
              {row.label}
            </text>
            <rect x={barLeft} y={y + 2} width={bw} height={13} rx="2" fill={row.color} />
            <text
              x={barLeft + bw + 8}
              y={y + 11.5}
              fontSize="8.2"
              fill="#334155"
              stroke="#FFFFFF"
              strokeWidth="4"
              strokeLinejoin="round"
              paintOrder="stroke"
            >
              {row.note}
            </text>
          </g>
        );
      })}

      <text x="320" y="164" textAnchor="middle" fontSize="8.2" fill="#475569">
        Dashed lines mark key official limits: ₹2.5 Lakh (major SSP schemes) and ₹8.0 Lakh (AICTE central schemes)
      </text>
    </svg>
  );
};

interface AppScreenshotsGalleryProps {
  captionPrefix?: string;
  startIndex?: number;
}

export const AppScreenshotsGallery: React.FC<AppScreenshotsGalleryProps> = ({
  captionPrefix = 'Fig. ',
  startIndex = 1,
}) => {
  const n = (offset: number) => `${captionPrefix}${startIndex + offset}`;

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3.5 items-start">
        <figure className="m-0">
          <div className="border border-slate-400 bg-slate-50 p-1">
            <img
              src="/assets/report/screen_checker_en.png"
              alt="SchemeMatch Eligibility Checker screen in English"
              className="w-full aspect-[16/10] object-contain block bg-white"
            />
          </div>
          <figcaption className="text-[8.6pt] font-bold text-center mt-1 leading-[1.25]">
            {n(0)} Eligibility Checker &amp; Student Form (English)
          </figcaption>
        </figure>

        <figure className="m-0">
          <div className="border border-slate-400 bg-slate-50 p-1">
            <img
              src="/assets/report/screen_results_en.png"
              alt="SchemeMatch Matched Schemes and summary counters"
              className="w-full aspect-[16/10] object-contain block bg-white"
            />
          </div>
          <figcaption className="text-[8.6pt] font-bold text-center mt-1 leading-[1.25]">
            {n(1)} Matched Schemes, Summary Bar &amp; Filters
          </figcaption>
        </figure>
      </div>

      <div className="grid grid-cols-2 gap-3.5 items-start">
        <figure className="m-0">
          <div className="border border-slate-400 bg-slate-50 p-1">
            <img
              src="/assets/report/screen_kannada.png"
              alt="SchemeMatch Kannada language view"
              className="w-full aspect-[16/10] object-contain block bg-white"
            />
          </div>
          <figcaption className="text-[8.6pt] font-bold text-center mt-1 leading-[1.25]">
            {n(2)} Bilingual Kannada (ಕನ್ನಡ) View
          </figcaption>
        </figure>

        <figure className="m-0">
          <div className="border border-slate-400 bg-slate-50 p-1">
            <img
              src="/assets/report/screen_guides.png"
              alt="SchemeMatch Latest Academic Guides deadline table"
              className="w-full aspect-[16/10] object-contain block bg-white"
            />
          </div>
          <figcaption className="text-[8.6pt] font-bold text-center mt-1 leading-[1.25]">
            {n(3)} Academic Guides &amp; SSP Deadlines
          </figcaption>
        </figure>
      </div>

      <figure className="m-0 border border-slate-300 bg-slate-50/70 p-2 flex items-center justify-center gap-5">
        <div className="border border-slate-400 bg-white p-0.5 shrink-0">
          <img
            src="/assets/report/screen_mobile.png"
            alt="SchemeMatch mobile responsive view"
            className="h-[138px] w-auto object-contain block bg-white"
          />
        </div>
        <figcaption className="text-left max-w-[360px]">
          <div className="text-[8.9pt] font-bold text-slate-900 mb-1">
            {n(4)} Mobile Responsive View (390px Phone Screen)
          </div>
          <p className="text-[8.6pt] leading-[1.45] text-slate-700 m-0">
            All nine eligibility choices, scheme cards, deadline labels, and Kannada translations
            stack into a clean single-column layout so students and parents can check eligibility
            easily on an ordinary smartphone with one hand.
          </p>
        </figcaption>
      </figure>
    </div>
  );
};

interface MetricsChartProps {
  metrics: ReportMetricsSnapshot;
}

export const PortalDistributionChart: React.FC<MetricsChartProps> = ({ metrics }) => {
  const rows = [
    { label: 'Karnataka SSP', value: metrics.portalCounts['Karnataka SSP'], color: '#1F4E79' },
    { label: 'National Portal (NSP)', value: metrics.portalCounts['National Portal (NSP)'], color: '#065F46' },
    { label: 'Seva Sindhu / Welfare', value: metrics.portalCounts['Seva Sindhu / Welfare'], color: '#8B4513' },
  ];
  const maxVal = Math.max(...rows.map((r) => r.value), 8);

  return (
    <svg
      viewBox="0 0 640 200"
      width="100%"
      className="block mx-auto"
      role="img"
      aria-label="AY 2026-27 Scheme Distribution by Official Portal"
      xmlns="http://www.w3.org/2000/svg"
      style={SVG_FONT}
    >
      <rect x="1" y="1" width="638" height="198" fill="#FFFFFF" stroke="#64748B" strokeWidth="0.9" />
      <text x="320" y="22" textAnchor="middle" fontSize="11.2" fontWeight="bold" fill="#0F172A">
        Number of Schemes by Official Portal (Total: {metrics.totalSchemes})
      </text>

      {[0, 2, 4, 6, 8, 10].map((tick) => {
        if (tick > maxVal + 1) return null;
        const y = 156 - (tick / maxVal) * 108;
        return (
          <g key={tick}>
            <line x1="80" y1={y} x2="590" y2={y} stroke="#E2E8F0" strokeWidth="0.8" />
            <text x="70" y={y + 3.5} textAnchor="end" fontSize="9.2" fill="#475569">{tick}</text>
          </g>
        );
      })}

      <line x1="80" y1="42" x2="80" y2="156" stroke="#0F172A" strokeWidth="1" />
      <line x1="80" y1="156" x2="590" y2="156" stroke="#0F172A" strokeWidth="1" />

      {rows.map((row, idx) => {
        const barW = 92;
        const center = 175 + idx * 155;
        const barH = (row.value / maxVal) * 108;
        const y = 156 - barH;
        const pct = Math.round((row.value / metrics.totalSchemes) * 100);
        return (
          <g key={row.label}>
            <rect x={center - barW / 2} y={y} width={barW} height={barH} fill={row.color} />
            <text x={center} y={y - 6} textAnchor="middle" fontSize="9.8" fontWeight="bold" fill="#0F172A">
              {row.value} ({pct}%)
            </text>
            <text x={center} y="173" textAnchor="middle" fontSize="9.8" fill="#0F172A">{row.label}</text>
          </g>
        );
      })}

      <text x="335" y="191" textAnchor="middle" fontSize="8.8" fill="#475569">
        Official Government Portal Groups
      </text>
    </svg>
  );
};

export const DeadlineStatusChart: React.FC<MetricsChartProps> = ({ metrics }) => {
  const rows = [
    { label: 'Closing Soon', value: metrics.closingSoonCount, color: '#9B0000' },
    { label: 'Open Later', value: metrics.activeLaterCount, color: '#1F4E79' },
    { label: 'Rolling / Open', value: metrics.rollingCount, color: '#065F46' },
    { label: 'Closed Phase-1', value: metrics.closedPhaseOneCount, color: '#64748B' },
  ];
  const maxVal = Math.max(...rows.map((r) => r.value), 10);

  return (
    <svg
      viewBox="0 0 640 190"
      width="100%"
      className="block mx-auto"
      role="img"
      aria-label="AY 2026-27 Deadline Status Breakdown"
      xmlns="http://www.w3.org/2000/svg"
      style={SVG_FONT}
    >
      <rect x="1" y="1" width="638" height="188" fill="#FFFFFF" stroke="#64748B" strokeWidth="0.9" />
      <text x="320" y="21" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#0F172A">
        AY 2026–27 Deadline Status Breakdown (as of Dec 18, 2026)
      </text>

      {[0, 4, 8, 12].map((tick) => {
        if (tick > maxVal + 2) return null;
        const y = 148 - (tick / maxVal) * 100;
        return (
          <g key={tick}>
            <line x1="72" y1={y} x2="595" y2={y} stroke="#E2E8F0" strokeWidth="0.8" />
            <text x="64" y={y + 3.5} textAnchor="end" fontSize="9" fill="#475569">{tick}</text>
          </g>
        );
      })}

      <line x1="72" y1="42" x2="72" y2="148" stroke="#0F172A" strokeWidth="1" />
      <line x1="72" y1="148" x2="595" y2="148" stroke="#0F172A" strokeWidth="1" />

      {rows.map((row, idx) => {
        const barW = 76;
        const center = 145 + idx * 124;
        const barH = Math.max((row.value / maxVal) * 100, row.value > 0 ? 4 : 0);
        const y = 148 - barH;
        return (
          <g key={row.label}>
            <rect x={center - barW / 2} y={y} width={barW} height={barH} fill={row.color} />
            <text x={center} y={y - 5} textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#0F172A">
              {row.value} scheme{row.value === 1 ? '' : 's'}
            </text>
            <text x={center} y="165" textAnchor="middle" fontSize="9.4" fill="#0F172A">{row.label}</text>
          </g>
        );
      })}

      <text x="335" y="181" textAnchor="middle" fontSize="8.6" fill="#475569">
        Closing-soon schemes appear first; Phase-1 closed schemes stay visible for extension checks
      </text>
    </svg>
  );
};

export const BenefitRangeChart: React.FC<MetricsChartProps> = ({ metrics }) => {
  const items = metrics.benefitHighlights;
  const maxInr = Math.max(...items.map((i) => i.maxAnnualInr), 50000);
  const colorMap: Record<string, string> = {
    'Karnataka SSP': '#1F4E79',
    'National Portal (NSP)': '#065F46',
    'Seva Sindhu / Welfare': '#8B4513',
  };

  return (
    <svg
      viewBox="0 0 640 232"
      width="100%"
      className="block mx-auto"
      role="img"
      aria-label="Maximum Annual Benefit Comparison Across Top 8 Schemes"
      xmlns="http://www.w3.org/2000/svg"
      style={SVG_FONT}
    >
      <rect x="1" y="1" width="638" height="230" fill="#FFFFFF" stroke="#64748B" strokeWidth="0.9" />
      <text x="320" y="21" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#0F172A">
        Maximum Annual Support — Top 8 Schemes (INR per Year)
      </text>

      {items.map((item, idx) => {
        const y = 38 + idx * 22;
        const barW = (item.maxAnnualInr / maxInr) * 330;
        return (
          <g key={item.id}>
            <text x="206" y={y + 11.5} textAnchor="end" fontSize="8.8" fill="#0F172A">
              {item.shortName}
            </text>
            <rect x="214" y={y + 2} width={barW} height={13} fill={colorMap[item.portal] ?? '#1F4E79'} />
            <text x={220 + barW} y={y + 11.5} fontSize="8.8" fontWeight="bold" fill="#0F172A">
              ₹{item.maxAnnualInr.toLocaleString('en-IN')}
            </text>
          </g>
        );
      })}

      <text x="320" y="220" textAnchor="middle" fontSize="8.4" fill="#475569">
        Values reflect the highest verified annual amount (including hostel allowance where offered)
      </text>
    </svg>
  );
};

export const PresetMatchesChart: React.FC<MetricsChartProps> = ({ metrics }) => {
  const presets = metrics.presetResults;
  const maxVal = Math.max(...presets.map((p) => p.matchedCount), 10);

  return (
    <svg
      viewBox="0 0 640 212"
      width="100%"
      className="block mx-auto"
      role="img"
      aria-label="Matched Schemes Across Sample Student Profiles"
      xmlns="http://www.w3.org/2000/svg"
      style={SVG_FONT}
    >
      <rect x="1" y="1" width="638" height="210" fill="#FFFFFF" stroke="#64748B" strokeWidth="0.9" />
      <text x="320" y="22" textAnchor="middle" fontSize="11.2" fontWeight="bold" fill="#0F172A">
        Matched Schemes by Portal for Three Sample Students
      </text>

      <g transform="translate(175, 33)">
        <rect x="0" y="0" width="10" height="10" fill="#1F4E79" />
        <text x="14" y="9" fontSize="9" fill="#0F172A">Karnataka SSP</text>
        <rect x="108" y="0" width="10" height="10" fill="#065F46" />
        <text x="122" y="9" fontSize="9" fill="#0F172A">Central NSP</text>
        <rect x="205" y="0" width="10" height="10" fill="#8B4513" />
        <text x="219" y="9" fontSize="9" fill="#0F172A">Seva Sindhu</text>
      </g>

      {[0, 2, 4, 6, 8, 10].map((tick) => {
        const y = 164 - (tick / maxVal) * 106;
        return (
          <g key={tick}>
            <line x1="72" y1={y} x2="600" y2={y} stroke="#E2E8F0" strokeWidth="0.8" />
            <text x="64" y={y + 3.5} textAnchor="end" fontSize="9" fill="#475569">{tick}</text>
          </g>
        );
      })}

      <line x1="72" y1="54" x2="72" y2="164" stroke="#0F172A" strokeWidth="1" />
      <line x1="72" y1="164" x2="600" y2="164" stroke="#0F172A" strokeWidth="1" />

      {presets.map((p, idx) => {
        const barW = 90;
        const cx = 168 + idx * 172;
        const hSsp = (p.sspCount / maxVal) * 106;
        const hNsp = (p.nspCount / maxVal) * 106;
        const hSeva = (p.sevaCount / maxVal) * 106;
        const ySsp = 164 - hSsp;
        const yNsp = ySsp - hNsp;
        const ySeva = yNsp - hSeva;
        const shortLabels = ['Profile 1: B.E. OBC', 'Profile 2: Girl Engg', 'Profile 3: Dip. SC'];
        const subLabels = ['₹2L · Day Scholar', '₹4L · General', '₹1.5L · Hosteller'];

        return (
          <g key={p.id}>
            <rect x={cx - barW / 2} y={ySsp} width={barW} height={hSsp} fill="#1F4E79" />
            <rect x={cx - barW / 2} y={yNsp} width={barW} height={hNsp} fill="#065F46" />
            <rect x={cx - barW / 2} y={ySeva} width={barW} height={hSeva} fill="#8B4513" />
            {p.sspCount > 0 && (
              <text x={cx} y={ySsp + hSsp / 2 + 3} textAnchor="middle" fontSize="9" fill="#FFFFFF" fontWeight="bold">{p.sspCount}</text>
            )}
            {p.nspCount > 0 && (
              <text x={cx} y={yNsp + hNsp / 2 + 3} textAnchor="middle" fontSize="9" fill="#FFFFFF" fontWeight="bold">{p.nspCount}</text>
            )}
            {p.sevaCount > 0 && (
              <text x={cx} y={ySeva + hSeva / 2 + 3} textAnchor="middle" fontSize="9" fill="#FFFFFF" fontWeight="bold">{p.sevaCount}</text>
            )}
            <text x={cx} y={ySeva - 6} textAnchor="middle" fontSize="9.6" fontWeight="bold" fill="#0F172A">
              Total: {p.matchedCount}
            </text>
            <text x={cx} y="180" textAnchor="middle" fontSize="9.4" fontWeight="bold" fill="#0F172A">
              {shortLabels[idx]}
            </text>
            <text x={cx} y="193" textAnchor="middle" fontSize="8.4" fill="#475569">
              {subLabels[idx]}
            </text>
          </g>
        );
      })}
    </svg>
  );
};
