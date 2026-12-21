import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Loader2,
  Maximize2,
  Minimize2,
  Plus,
  Printer,
  RotateCcw,
  ScrollText,
  Trash2,
} from 'lucide-react';
import {
  DEFAULT_REPORT_METADATA,
  type ReportMetadata,
  type ReportTemplateVariant,
} from '../data/reportTemplate';
import type { PageTranslations } from '../data/pages';
import { exportReportContainerToPdf } from '../utils/exportReportPdf';
import { formatGuideName } from '../utils/reportPagination';
import {
  getTemplateJumpLinks,
  getTemplateOptionMeta,
  getTemplatePageDescriptors,
  REPORT_TEMPLATE_OPTIONS,
  ReportTemplateRenderer,
} from './ReportTemplateRenderer';

const REPORT_STORAGE_KEY = 'schemematch_report_meta_v1';

interface ReportBuilderViewProps {
  pageT: PageTranslations;
  onBackToChecker: () => void;
}

function loadSavedReportMeta(): ReportMetadata {
  try {
    const raw = window.localStorage.getItem(REPORT_STORAGE_KEY);
    if (!raw) return DEFAULT_REPORT_METADATA;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && Array.isArray(parsed.students)) {
      const merged: ReportMetadata = { ...DEFAULT_REPORT_METADATA, ...parsed };
      const rawGuide = typeof merged.guideName === 'string' ? merged.guideName.trim() : '';
      merged.guideName =
        !rawGuide || rawGuide.toLowerCase() === 'faculty guide name'
          ? 'Mr. Surya B S'
          : formatGuideName(rawGuide);
      return merged;
    }
    return DEFAULT_REPORT_METADATA;
  } catch {
    return DEFAULT_REPORT_METADATA;
  }
}

export const ReportBuilderView: React.FC<ReportBuilderViewProps> = ({
  pageT,
  onBackToChecker,
}) => {
  const [meta, setMeta] = useState<ReportMetadata>(loadSavedReportMeta);
  const [activeEditorTab, setActiveEditorTab] = useState<
    'details' | 'team' | 'faculty' | 'abstract'
  >('details');
  const [viewMode, setViewMode] = useState<'continuous' | 'single'>('continuous');
  const [focusMode, setFocusMode] = useState<boolean>(false);
  const [activePageId, setActivePageId] = useState<string>('rpt-cover');
  const [zoom, setZoom] = useState<number>(() =>
    typeof window !== 'undefined' && window.innerWidth < 640 ? 0.42 : 0.85
  );
  const [isExportingPdf, setIsExportingPdf] = useState<boolean>(false);
  const [exportProgress, setExportProgress] = useState<{
    current: number;
    total: number;
  } | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);
  const [exportSuccessCount, setExportSuccessCount] = useState<number | null>(null);

  const activeTemplate = useMemo(
    () => getTemplateOptionMeta(meta.templateVariant),
    [meta.templateVariant]
  );

  const pages = useMemo(
    () => getTemplatePageDescriptors(meta),
    [meta.templateVariant, meta.includeAppendices, meta.includeGuidelinesInCombined]
  );

  const visibleJumpLinks = useMemo(
    () => getTemplateJumpLinks(meta),
    [meta.templateVariant, meta.includeAppendices, meta.includeGuidelinesInCombined]
  );

  const activeIdx = useMemo(() => {
    const idx = pages.findIndex((p) => p.id === activePageId);
    return idx >= 0 ? idx : 0;
  }, [pages, activePageId]);

  const frontPageCount = useMemo(
    () => pages.filter((p) => p.group === 'front').length,
    [pages]
  );
  const bodyPageCount = pages.length - frontPageCount;

  useEffect(() => {
    try {
      window.localStorage.setItem(REPORT_STORAGE_KEY, JSON.stringify(meta));
    } catch {
      // ignore storage errors
    }
  }, [meta]);

  // Clamp activePageId when switching templates or toggling optional sheets
  useEffect(() => {
    if (!pages.some((p) => p.id === activePageId)) {
      setActivePageId(pages[0]?.id ?? 'cit-cover');
    }
  }, [pages, activePageId]);

  // Signal global print stylesheet to print the full A4 academic report rather than the eligibility summary
  useEffect(() => {
    document.documentElement.setAttribute('data-print-mode', 'report');
    return () => {
      document.documentElement.removeAttribute('data-print-mode');
    };
  }, []);

  // Track visible page in continuous scroll mode
  useEffect(() => {
    if (viewMode !== 'continuous' || typeof IntersectionObserver === 'undefined') {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActivePageId(visible[0].target.id);
        }
      },
      { threshold: [0.25, 0.5, 0.75] }
    );

    const nodes = pages
      .map((p) => document.getElementById(p.id))
      .filter((el): el is HTMLElement => el !== null);
    for (const node of nodes) {
      observer.observe(node);
    }
    return () => observer.disconnect();
  }, [viewMode, pages]);

  const handleJump = useCallback(
    (id: string) => {
      if (!pages.some((p) => p.id === id)) return;
      setActivePageId(id);
      if (viewMode === 'continuous') {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      } else {
        const previewEl = document.getElementById('report-preview-top');
        if (previewEl) {
          previewEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    },
    [pages, viewMode]
  );

  // Keyboard ArrowLeft / ArrowRight navigation in Single-Page mode
  useEffect(() => {
    if (viewMode !== 'single') return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable) {
        return;
      }
      if (e.key === 'ArrowLeft' && activeIdx > 0) {
        e.preventDefault();
        setActivePageId(pages[activeIdx - 1].id);
      } else if (e.key === 'ArrowRight' && activeIdx < pages.length - 1) {
        e.preventDefault();
        setActivePageId(pages[activeIdx + 1].id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [viewMode, activeIdx, pages]);

  const updateField = <K extends keyof ReportMetadata>(
    key: K,
    value: ReportMetadata[K]
  ) => {
    setMeta((prev) => ({ ...prev, [key]: value }));
  };

  const updateStudent = (
    index: number,
    field: 'name' | 'usn',
    value: string
  ) => {
    setMeta((prev) => ({
      ...prev,
      students: prev.students.map((st, idx) =>
        idx === index ? { ...st, [field]: value } : st
      ),
    }));
  };

  const addStudent = () => {
    setMeta((prev) => ({
      ...prev,
      students: [...prev.students, { name: '', usn: '' }],
    }));
  };

  const removeStudent = (index: number) => {
    setMeta((prev) => ({
      ...prev,
      students: prev.students.filter((_, idx) => idx !== index),
    }));
  };

  const handleReset = () => {
    setMeta(DEFAULT_REPORT_METADATA);
    try {
      window.localStorage.removeItem(REPORT_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const handlePrevPage = () => {
    if (activeIdx > 0) {
      handleJump(pages[activeIdx - 1].id);
    }
  };

  const handleNextPage = () => {
    if (activeIdx < pages.length - 1) {
      handleJump(pages[activeIdx + 1].id);
    }
  };

  const handlePrintPdf = () => {
    document.documentElement.setAttribute('data-print-mode', 'report');
    window.print();
  };

  const handleExportPdf = async () => {
    if (isExportingPdf) return;
    setExportError(null);
    setExportSuccessCount(null);
    setIsExportingPdf(true);
    setExportProgress({ current: 1, total: pages.length });
    try {
      const count = await exportReportContainerToPdf({
        filename: `${activeTemplate.fileStem}_${pages.length}pages.pdf`,
        onProgress: (current, total) => setExportProgress({ current, total }),
      });
      setExportSuccessCount(count);
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Unable to generate PDF file.';
      setExportError(
        `${msg} Try opening the app in a new tab and using browser Print.`
      );
    } finally {
      setIsExportingPdf(false);
      setExportProgress(null);
    }
  };

  const handleDownloadHtml = () => {
    const container = document.querySelector('.report-doc-container');
    if (!container) return;
    const origin = window.location.origin;
    const clone = container.cloneNode(true) as HTMLElement;
    clone.querySelectorAll('.report-page.hidden').forEach((el) => {
      el.classList.remove('hidden');
    });
    const serialized = clone.outerHTML.replace(
      /src="\/assets\//g,
      `src="${origin}/assets/`
    );

    const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${meta.projectTitle} — CITech Report (${pages.length} Pages)</title>
<style>
  @page { size: A4 portrait; margin: 0; }
  * { box-sizing: border-box; }
  body { margin: 0; background: #e2e8f0; font-family: "Times New Roman", "Liberation Serif", Georgia, "Noto Sans Kannada", serif; color: #000; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .report-doc-container { display: flex; flex-direction: column; gap: 20px; align-items: center; padding: 16px 0; }
  .report-page { width: 210mm; height: 297mm; margin: 0 auto; background: #fff; overflow: hidden; page-break-after: always; break-after: page; display: flex; flex-direction: column; box-shadow: 0 2px 10px rgba(15,23,42,0.12); }
  .report-page h1, .report-page h2, .report-page h3 { font-family: inherit; letter-spacing: normal; }
  .report-page.hidden { display: flex !important; }
  .report-page:last-child { page-break-after: auto; break-after: auto; }
  .report-front-page { padding: 9mm 10mm; }
  .report-front-frame { border: 2.5px solid #000; padding: 8mm 9mm 8mm 9mm; height: 100%; display: flex; flex-direction: column; justify-content: space-between; }
  .report-body-page { padding: 10mm 17mm 10mm 19mm; }
  .report-cit-front-page { padding: 10mm 11mm; }
  .report-cit-front-frame { border: 2.2px solid #000; outline: 1px solid #000; outline-offset: -4.5px; padding: 9mm 11mm 8mm 11mm; height: 100%; display: flex; flex-direction: column; justify-content: space-between; }
  .report-cit-body-page { padding: 13mm 18mm 12mm 22mm; }
  .report-cit-rule { height: 4.5px; border-top: 2.2px solid #5C1A1B; border-bottom: 1px solid #5C1A1B; width: 100%; }
  .text-cit-purple { color: #5B2C8E; }
  .text-cit-heading { color: #2E5077; }
  .report-prose p { text-align: justify; hyphens: none; margin: 0 0 11px 0; }
  .report-prose ul, .report-prose ol { margin: 0 0 10px 0; padding-left: 20px; }
  .report-prose code { font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 8.8pt; }
  .report-eq { display: flex; align-items: center; justify-content: space-between; margin: 10px 0; padding: 7px 14px; border: 1px solid #CBD5E1; background: #F8FAFC; font-size: 10.5pt; }
  .report-eq-math { flex: 1; text-align: center; font-style: italic; letter-spacing: 0.01em; }
  .report-eq-num { font-style: normal; font-weight: bold; font-size: 9.8pt; color: #1E293B; margin-left: 12px; white-space: nowrap; }
  .report-code { font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace; font-size: 7.7pt; line-height: 1.5; background: #F8FAFC; border: 1px solid #94A3B8; border-left: 3px solid #1F4E79; padding: 9px 12px; margin: 10px 0; white-space: pre-wrap; word-break: break-word; text-align: left; color: #0F172A; }
  .report-table { width: 100%; border-collapse: collapse; font-size: 9.4pt; line-height: 1.42; text-align: left; }
  .report-table th, .report-table td { border: 1px solid #1E293B; padding: 6px 8px; vertical-align: top; }
  .report-table thead th { background: #F1F5F9; font-weight: bold; color: #0F172A; }
  .report-table.report-table-compact { font-size: 8.1pt; line-height: 1.24; }
  .report-table.report-table-compact th, .report-table.report-table-compact td { padding: 3.5px 6px; }
  .grid { display: grid; }
  .grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .grid-cols-\\[28mm_1fr_24mm\\] { grid-template-columns: 28mm 1fr 24mm; }
  .grid-cols-\\[32px_1fr\\] { grid-template-columns: 32px 1fr; }
  .grid-cols-\\[1fr_76px\\] { grid-template-columns: 1fr 76px; }
  .grid-cols-\\[36px_1fr\\] { grid-template-columns: 36px 1fr; }
  .grid-cols-\\[90px_1fr_80px\\] { grid-template-columns: 90px 1fr 80px; }
  .grid-cols-\\[96px_1fr_76px\\] { grid-template-columns: 96px 1fr 76px; }
  .flex { display: flex; }
  .flex-col { flex-direction: column; }
  .flex-1 { flex: 1; }
  .items-start { align-items: flex-start; }
  .items-center { align-items: center; }
  .items-baseline { align-items: baseline; }
  .justify-between { justify-content: space-between; }
  .justify-center { justify-content: center; }
  .gap-2 { gap: 8px; }
  .gap-3 { gap: 12px; }
  .gap-4 { gap: 16px; }
  .text-center { text-align: center; }
  .text-left { text-align: left; }
  .text-right { text-align: right; }
  .text-justify { text-align: justify; }
  .font-bold { font-weight: bold; }
  .font-normal { font-weight: normal; }
  .font-semibold { font-weight: 600; }
  .italic { font-style: italic; }
  .uppercase { text-transform: uppercase; }
  .whitespace-nowrap { white-space: nowrap; }
  .whitespace-pre-line { white-space: pre-line; }
  .indent-8 { text-indent: 2rem; }
  .w-full { width: 100%; }
  .h-full { height: 100%; }
  .mt-auto { margin-top: auto; }
  .shrink-0 { flex-shrink: 0; }
  .border-collapse { border-collapse: collapse; }
  .bg-transparent { background: transparent; }
  .border-0 { border: 0; }
  .p-0 { padding: 0; }
  .bg-\\[\\#8B4513\\] { background: #8B4513; }
  .bg-\\[\\#F1F5F9\\] { background: #F1F5F9; }
  .bg-\\[\\#F8FAFC\\] { background: #F8FAFC; }
  .text-\\[\\#1F4E79\\] { color: #1F4E79; }
  .text-\\[\\#9B0000\\] { color: #9B0000; }
  .text-\\[\\#065F46\\] { color: #065F46; }
  .text-\\[\\#1E293B\\] { color: #1E293B; }
  .text-\\[\\#334155\\] { color: #334155; }
  .text-\\[\\#475569\\] { color: #475569; }
  .text-\\[\\#0F172A\\] { color: #0F172A; }
  button { font-family: inherit; font-size: inherit; color: inherit; background: transparent; border: 0; padding: 0; text-align: inherit; cursor: default; }
  .border-b { border-bottom: 1px solid #000; }
  .space-y-1\\.5 > * + * { margin-top: 6px; }
  .space-y-2 > * + * { margin-top: 8px; }
  .space-y-2\\.5 > * + * { margin-top: 10px; }
  .space-y-3 > * + * { margin-top: 12px; }
  .space-y-3\\.5 > * + * { margin-top: 14px; }
  .space-y-4 > * + * { margin-top: 16px; }
  .space-y-5 > * + * { margin-top: 20px; }
  .space-y-7 > * + * { margin-top: 28px; }
  .space-y-9 > * + * { margin-top: 36px; }
  @media print {
    body { background: #fff; }
    .report-doc-container { padding: 0; gap: 0; }
    .report-page { margin: 0; box-shadow: none; }
  }
</style>
</head>
<body>${serialized}</body>
</html>`;

    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeTemplate.fileStem}_${pages.length}pages.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4" data-testid="report-builder-view">
      {/* Top Action Bar (Hidden when printing) */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-[#E3E8EE] pb-4 min-w-0">
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 min-w-0">
          <button
            type="button"
            data-testid="back-to-checker-btn"
            onClick={onBackToChecker}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#E3E8EE] bg-white px-3 py-2 text-xs font-semibold text-[#0A2540] hover:bg-slate-50 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#0077E6]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#0077E6]" aria-hidden="true" />
            <span>{pageT.backToChecker}</span>
          </button>

          <div className="min-w-0">
            <h1 className="font-display text-lg sm:text-xl font-bold text-[#0A2540] leading-tight">
              {activeTemplate.title}
            </h1>
            <p className="text-xs text-[#425466]">
              {pages.length} pages ({frontPageCount} Front + {bodyPageCount} Body) · {activeTemplate.subtitle}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#E3E8EE] bg-white px-3 py-2 text-xs font-semibold text-[#425466] hover:text-[#0A2540] hover:bg-slate-50 transition-colors whitespace-nowrap"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Template</span>
          </button>

          <button
            type="button"
            data-testid="report-download-html-btn"
            onClick={handleDownloadHtml}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#E3E8EE] bg-white px-3 py-2 text-xs font-semibold text-[#0A2540] hover:bg-slate-50 transition-colors whitespace-nowrap"
          >
            <Download className="h-3.5 w-3.5 text-[#0077E6]" aria-hidden="true" />
            <span>Download HTML</span>
          </button>

          <button
            type="button"
            data-testid="report-export-pdf-btn"
            onClick={handleExportPdf}
            disabled={isExportingPdf}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#0077E6] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0066CC] active:scale-[0.98] disabled:opacity-75 disabled:cursor-wait transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0077E6]"
          >
            {isExportingPdf ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                <span className="tabular-nums">
                  Generating PDF ({exportProgress?.current ?? 1}/{exportProgress?.total ?? pages.length})…
                </span>
              </>
            ) : (
              <>
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Export PDF ({pages.length} Pages)</span>
              </>
            )}
          </button>
        </div>
      </div>

      {exportError && (
        <div
          role="alert"
          className="no-print rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-800 flex flex-wrap items-center justify-between gap-2"
        >
          <span>{exportError}</span>
          <button
            type="button"
            onClick={handlePrintPdf}
            className="cursor-pointer rounded border border-red-300 bg-white px-2.5 py-1 font-semibold text-red-900 hover:bg-red-100 whitespace-nowrap"
          >
            Try Browser Print
          </button>
        </div>
      )}

      {exportSuccessCount !== null && !isExportingPdf && !exportError && (
        <div
          role="status"
          data-testid="report-export-success"
          className="no-print rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs text-emerald-900 flex flex-wrap items-center justify-between gap-2"
        >
          <span>
            Downloaded <strong>{activeTemplate.fileStem}_{exportSuccessCount}pages.pdf</strong> ({exportSuccessCount} A4 pages).
          </span>
          <button
            type="button"
            onClick={() => setExportSuccessCount(null)}
            className="cursor-pointer font-semibold text-emerald-800 hover:underline whitespace-nowrap"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* 4-Template Switcher Bar (Hidden when printing) */}
      <div
        role="tablist"
        aria-label="Choose report template format"
        className="no-print grid grid-cols-2 lg:grid-cols-4 gap-2 rounded-xl border border-[#E3E8EE] bg-white p-1.5"
      >
        {REPORT_TEMPLATE_OPTIONS.map((opt) => {
          const isSelected = meta.templateVariant === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              data-testid={`report-template-tab-${opt.id}`}
              onClick={() => {
                updateField('templateVariant', opt.id as ReportTemplateVariant);
                const topEl = document.getElementById('report-preview-top');
                if (topEl) topEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className={`cursor-pointer rounded-lg border px-3 py-2 text-left transition-all min-w-0 ${
                isSelected
                  ? 'border-[#0077E6] bg-[#EFF6FF] text-[#0A2540] shadow-xs'
                  : 'border-transparent bg-transparent text-[#425466] hover:bg-slate-50 hover:text-[#0A2540]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold truncate">{opt.shortLabel}</span>
                {isSelected && (
                  <span className="h-2 w-2 rounded-full bg-[#0077E6] shrink-0" aria-hidden="true" />
                )}
              </div>
              <div className="text-[10.5px] text-[#5B6B7C] truncate mt-0.5">
                {opt.id === 'cit_combined' && 'Part A + Part B · 1 PDF'}
                {opt.id === 'cit_part_a' && '1BCP308 Front Matter (11p)'}
                {opt.id === 'cit_part_b' && '1BCP308 Body & App. (27p)'}
                {opt.id === 'classic' && '6-Ch M.Tech Style (36p)'}
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Split Workspace: Left Editor (collapsible in Focus Mode) + Right Live A4 Preview */}
      <div
        className={`grid grid-cols-1 gap-5 items-start min-w-0 ${
          focusMode ? 'xl:grid-cols-1' : 'xl:grid-cols-[356px_1fr]'
        }`}
      >
        {/* Left Customization Sidebar */}
        {!focusMode && (
          <aside
            aria-label="Report template fields"
            className="no-print rounded-xl border border-[#E3E8EE] bg-white p-4 xl:sticky xl:top-20 space-y-4 min-w-0"
          >
            <div className="flex items-center gap-2 border-b border-[#E3E8EE] pb-2.5">
              <FileText className="h-4 w-4 text-[#0077E6]" aria-hidden="true" />
              <span className="font-display text-sm font-bold text-[#0A2540]">
                Customize Template Fields
              </span>
            </div>

            {/* Editor Tabs */}
            <div
              role="tablist"
              aria-label="Template editor sections"
              className="grid grid-cols-4 gap-1 rounded-lg border border-[#E3E8EE] bg-[#F6F9FC] p-1"
            >
              {(
                [
                  ['details', 'Project'],
                  ['team', 'Team'],
                  ['faculty', 'Faculty'],
                  ['abstract', 'Abstract'],
                ] as const
              ).map(([tabKey, label]) => (
                <button
                  key={tabKey}
                  type="button"
                  role="tab"
                  aria-selected={activeEditorTab === tabKey}
                  onClick={() => setActiveEditorTab(tabKey)}
                  className={`cursor-pointer rounded-md py-1.5 text-[11px] font-semibold transition-colors whitespace-nowrap ${
                    activeEditorTab === tabKey
                      ? 'bg-white text-[#0A2540] border border-[#E3E8EE]'
                      : 'text-[#425466] hover:text-[#0A2540]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Tab 1: Project Details */}
            {activeEditorTab === 'details' && (
              <div className="space-y-3 text-xs">
                <div>
                  <label htmlFor="rpt-input-title" className="block font-semibold text-[#0A2540] mb-1">
                    Project Title (Cover &amp; Certificates)
                  </label>
                  <textarea
                    id="rpt-input-title"
                    rows={3}
                    value={meta.projectTitle}
                    onChange={(e) => updateField('projectTitle', e.target.value)}
                    className="w-full rounded-lg border border-[#E3E8EE] bg-[#F6F9FC] px-2.5 py-2 text-xs text-[#0A2540] focus:border-[#0077E6] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="rpt-input-short-title" className="block font-semibold text-[#0A2540] mb-1">
                    Running Header Short Title
                  </label>
                  <input
                    id="rpt-input-short-title"
                    type="text"
                    value={meta.shortHeaderTitle}
                    onChange={(e) => updateField('shortHeaderTitle', e.target.value)}
                    className="w-full rounded-lg border border-[#E3E8EE] bg-[#F6F9FC] px-2.5 py-2 text-xs text-[#0A2540] focus:border-[#0077E6] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label htmlFor="rpt-input-degree" className="block font-semibold text-[#0A2540] mb-1">
                      Degree
                    </label>
                    <input
                      id="rpt-input-degree"
                      type="text"
                      value={meta.degreeName}
                      onChange={(e) => updateField('degreeName', e.target.value)}
                      className="w-full rounded-lg border border-[#E3E8EE] bg-[#F6F9FC] px-2.5 py-2 text-xs text-[#0A2540] focus:border-[#0077E6] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="rpt-input-sem" className="block font-semibold text-[#0A2540] mb-1">
                      Semester
                    </label>
                    <input
                      id="rpt-input-sem"
                      type="text"
                      value={meta.semesterLabel}
                      onChange={(e) => updateField('semesterLabel', e.target.value)}
                      className="w-full rounded-lg border border-[#E3E8EE] bg-[#F6F9FC] px-2.5 py-2 text-xs text-[#0A2540] focus:border-[#0077E6] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label htmlFor="rpt-input-footer-deg" className="block font-semibold text-[#0A2540] mb-1">
                      Footer Left Tag
                    </label>
                    <input
                      id="rpt-input-footer-deg"
                      type="text"
                      value={meta.degreeShortFooter}
                      onChange={(e) => updateField('degreeShortFooter', e.target.value)}
                      className="w-full rounded-lg border border-[#E3E8EE] bg-[#F6F9FC] px-2.5 py-2 text-xs text-[#0A2540] focus:border-[#0077E6] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="rpt-input-ay" className="block font-semibold text-[#0A2540] mb-1">
                      Academic Year
                    </label>
                    <input
                      id="rpt-input-ay"
                      type="text"
                      value={meta.academicYearCover}
                      onChange={(e) => {
                        updateField('academicYearCover', e.target.value);
                        updateField(
                          'academicYearFooter',
                          e.target.value.replace(/^(\d{4})-20(\d{2})$/, '$1-$2')
                        );
                      }}
                      className="w-full rounded-lg border border-[#E3E8EE] bg-[#F6F9FC] px-2.5 py-2 text-xs text-[#0A2540] focus:border-[#0077E6] focus:bg-white focus:outline-none tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label htmlFor="rpt-input-date" className="block font-semibold text-[#0A2540] mb-1">
                      Submission Date
                    </label>
                    <input
                      id="rpt-input-date"
                      type="text"
                      placeholder="e.g., 20-01-2027"
                      value={meta.submissionDate}
                      onChange={(e) => updateField('submissionDate', e.target.value)}
                      className="w-full rounded-lg border border-[#E3E8EE] bg-[#F6F9FC] px-2.5 py-2 text-xs text-[#0A2540] focus:border-[#0077E6] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="rpt-input-place" className="block font-semibold text-[#0A2540] mb-1">
                      Place
                    </label>
                    <input
                      id="rpt-input-place"
                      type="text"
                      value={meta.submissionPlace}
                      onChange={(e) => updateField('submissionPlace', e.target.value)}
                      className="w-full rounded-lg border border-[#E3E8EE] bg-[#F6F9FC] px-2.5 py-2 text-xs text-[#0A2540] focus:border-[#0077E6] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                {/* GitHub Repo Link for CITech Appendix I C */}
                {meta.templateVariant !== 'classic' && (
                  <div>
                    <label htmlFor="rpt-input-repo" className="block font-semibold text-[#0A2540] mb-1">
                      GitHub / Repository URL (Appendix I – C)
                    </label>
                    <input
                      id="rpt-input-repo"
                      type="url"
                      placeholder="https://github.com/username/schemematch"
                      value={meta.githubRepoUrl}
                      onChange={(e) => updateField('githubRepoUrl', e.target.value)}
                      className="w-full rounded-lg border border-[#E3E8EE] bg-[#F6F9FC] px-2.5 py-2 text-xs text-[#0A2540] focus:border-[#0077E6] focus:bg-white focus:outline-none"
                    />
                  </div>
                )}

                {/* Combined Guidelines Toggle */}
                {meta.templateVariant === 'cit_combined' && (
                  <label
                    htmlFor="rpt-toggle-guidelines"
                    className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-[#E3E8EE] bg-[#F6F9FC] p-2.5 hover:bg-slate-50 transition-colors"
                  >
                    <input
                      id="rpt-toggle-guidelines"
                      data-testid="report-guidelines-toggle"
                      type="checkbox"
                      checked={meta.includeGuidelinesInCombined}
                      onChange={(e) =>
                        updateField('includeGuidelinesInCombined', e.target.checked)
                      }
                      className="mt-0.5 h-3.5 w-3.5 accent-[#0077E6]"
                    />
                    <span className="leading-snug">
                      <span className="block font-semibold text-[#0A2540]">
                        Include 1BCP308 Guidelines Sheet
                      </span>
                      <span className="block text-[11px] text-[#425466]">
                        {meta.includeGuidelinesInCombined
                          ? '38 pages total (includes instruction sheet before Cover).'
                          : '37 pages total (starts directly on Cover Page for submission).'}
                      </span>
                    </span>
                  </label>
                )}

                {/* Appendices Toggle (Classic template only) */}
                {meta.templateVariant === 'classic' && (
                  <label
                    htmlFor="rpt-toggle-appendices"
                    className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-[#E3E8EE] bg-[#F6F9FC] p-2.5 hover:bg-slate-50 transition-colors"
                  >
                    <input
                      id="rpt-toggle-appendices"
                      data-testid="report-appendices-toggle"
                      type="checkbox"
                      checked={meta.includeAppendices}
                      onChange={(e) => updateField('includeAppendices', e.target.checked)}
                      className="mt-0.5 h-3.5 w-3.5 accent-[#0077E6]"
                    />
                    <span className="leading-snug">
                      <span className="block font-semibold text-[#0A2540]">
                        Include Appendices A &amp; B
                      </span>
                      <span className="block text-[11px] text-[#425466]">
                        {meta.includeAppendices
                          ? '36 pages total (includes all 20 schemes + 14 docs).'
                          : '33 pages total (core chapters + references only).'}
                      </span>
                    </span>
                  </label>
                )}
              </div>
            )}

            {/* Tab 2: Team Members */}
            {activeEditorTab === 'team' && (
              <div className="space-y-3 text-xs">
                <p className="text-[#425466] leading-relaxed">
                  Updates Cover, Certificate, Declaration (auto-switches I/We), and Acknowledgement signatures live.
                </p>
                {meta.students.map((st, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-[#E3E8EE] bg-[#F6F9FC] p-2.5 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-[#0A2540]">
                        Student {idx + 1}
                      </span>
                      {meta.students.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeStudent(idx)}
                          aria-label={`Remove student ${idx + 1}`}
                          className="cursor-pointer text-[#DC2626] hover:text-red-800 p-0.5"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                    <input
                      type="text"
                      aria-label={`Student ${idx + 1} name`}
                      placeholder="FULL NAME"
                      value={st.name}
                      onChange={(e) => updateStudent(idx, 'name', e.target.value)}
                      className="w-full rounded border border-[#E3E8EE] bg-white px-2.5 py-1.5 text-xs text-[#0A2540] focus:border-[#0077E6] focus:outline-none"
                    />
                    <input
                      type="text"
                      aria-label={`Student ${idx + 1} USN`}
                      placeholder="USN / Roll Code (e.g., 1CD24CS001)"
                      value={st.usn}
                      onChange={(e) => updateStudent(idx, 'usn', e.target.value)}
                      className="w-full rounded border border-[#E3E8EE] bg-white px-2.5 py-1.5 text-xs font-mono text-[#0A2540] focus:border-[#0077E6] focus:outline-none"
                    />
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addStudent}
                  className="w-full inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-dashed border-[#0077E6]/60 bg-[#EFF6FF]/40 px-3 py-2 text-xs font-semibold text-[#0077E6] hover:bg-[#EFF6FF]"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Add Team Member</span>
                </button>
              </div>
            )}

            {/* Tab 3: Faculty / Signatories */}
            {activeEditorTab === 'faculty' && (
              <div className="space-y-3 text-xs">
                <div>
                  <label htmlFor="rpt-guide-name" className="block font-semibold text-[#0A2540] mb-1">
                    Project Guide Name
                  </label>
                  <input
                    id="rpt-guide-name"
                    type="text"
                    value={meta.guideName}
                    onChange={(e) => updateField('guideName', e.target.value)}
                    className="w-full rounded-lg border border-[#E3E8EE] bg-[#F6F9FC] px-2.5 py-2 text-xs text-[#0A2540] focus:border-[#0077E6] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="rpt-guide-desig" className="block font-semibold text-[#0A2540] mb-1">
                    Guide Designation
                  </label>
                  <input
                    id="rpt-guide-desig"
                    type="text"
                    value={meta.guideDesignation}
                    onChange={(e) => updateField('guideDesignation', e.target.value)}
                    className="w-full rounded-lg border border-[#E3E8EE] bg-[#F6F9FC] px-2.5 py-2 text-xs text-[#0A2540] focus:border-[#0077E6] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="rpt-hod-name" className="block font-semibold text-[#0A2540] mb-1">
                    Head of Department (HOD)
                  </label>
                  <input
                    id="rpt-hod-name"
                    type="text"
                    value={meta.hodName}
                    onChange={(e) => updateField('hodName', e.target.value)}
                    className="w-full rounded-lg border border-[#E3E8EE] bg-[#F6F9FC] px-2.5 py-2 text-xs text-[#0A2540] focus:border-[#0077E6] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="rpt-principal-name" className="block font-semibold text-[#0A2540] mb-1">
                    Principal / Director
                  </label>
                  <input
                    id="rpt-principal-name"
                    type="text"
                    value={meta.principalName}
                    onChange={(e) => updateField('principalName', e.target.value)}
                    className="w-full rounded-lg border border-[#E3E8EE] bg-[#F6F9FC] px-2.5 py-2 text-xs text-[#0A2540] focus:border-[#0077E6] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="rpt-chairman-name" className="block font-semibold text-[#0A2540] mb-1">
                    Chairman (Acknowledgement)
                  </label>
                  <input
                    id="rpt-chairman-name"
                    type="text"
                    value={meta.chairmanName}
                    onChange={(e) => updateField('chairmanName', e.target.value)}
                    className="w-full rounded-lg border border-[#E3E8EE] bg-[#F6F9FC] px-2.5 py-2 text-xs text-[#0A2540] focus:border-[#0077E6] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* Tab 4: Abstract */}
            {activeEditorTab === 'abstract' && (
              <div className="space-y-2 text-xs">
                <label htmlFor="rpt-abstract-text" className="block font-semibold text-[#0A2540]">
                  Abstract Prose (Page i)
                </label>
                <textarea
                  id="rpt-abstract-text"
                  rows={12}
                  value={meta.abstractText}
                  onChange={(e) => updateField('abstractText', e.target.value)}
                  className="w-full rounded-lg border border-[#E3E8EE] bg-[#F6F9FC] px-2.5 py-2 text-xs leading-relaxed text-[#0A2540] focus:border-[#0077E6] focus:bg-white focus:outline-none"
                />
              </div>
            )}

            {/* Print / Export Tip */}
            <div className="border-t border-[#E3E8EE] pt-3 space-y-2 text-[11px] leading-relaxed text-[#425466]">
              <div>
                Click <strong>Export PDF ({pages.length} Pages)</strong> to download a complete A4
                PDF directly inside the browser.
              </div>
              <button
                type="button"
                data-testid="report-browser-print-btn"
                onClick={handlePrintPdf}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#E3E8EE] bg-[#F6F9FC] px-2.5 py-1 text-[11px] font-semibold text-[#0A2540] hover:bg-slate-100 transition-colors"
              >
                <Printer className="h-3 w-3 text-[#0077E6]" aria-hidden="true" />
                <span>Or open Browser Print dialog</span>
              </button>
            </div>
          </aside>
        )}

        {/* Right Live A4 Preview Pane */}
        <section
          id="report-preview-top"
          aria-label="Live A4 report preview"
          className="min-w-0 space-y-3 scroll-mt-20"
        >
          {/* Upgraded Sticky Preview Toolbar (Hidden on print) */}
          <div className="no-print sticky top-[58px] sm:top-[64px] z-20 rounded-xl border border-[#E3E8EE] bg-white/95 backdrop-blur px-3 py-2 flex flex-col gap-2 shadow-sm">
            {/* Row 1: Count + View Mode + Focus + Zoom */}
            <div className="flex flex-wrap items-center justify-between gap-2 min-w-0">
              <div className="flex flex-wrap items-center gap-2 min-w-0">
                <span className="text-xs font-bold text-[#0A2540] tabular-nums">
                  {pages.length} Pages
                </span>
                <span className="text-[11px] text-[#425466] hidden sm:inline">
                  ({frontPageCount} Front + {bodyPageCount} Body) · Sheet {activeIdx + 1}/{pages.length}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                {/* Scroll vs Single-Page View Switch */}
                <div
                  role="group"
                  aria-label="Preview view mode"
                  className="inline-flex items-center rounded-md border border-[#E3E8EE] bg-[#F6F9FC] p-0.5 text-[11px]"
                >
                  <button
                    type="button"
                    data-testid="report-mode-scroll-btn"
                    onClick={() => setViewMode('continuous')}
                    className={`inline-flex cursor-pointer items-center gap-1 rounded px-2 py-0.5 font-semibold whitespace-nowrap transition-colors ${
                      viewMode === 'continuous'
                        ? 'bg-white text-[#0A2540] border border-[#E3E8EE]'
                        : 'text-[#425466] hover:text-[#0A2540]'
                    }`}
                  >
                    <ScrollText className="h-3 w-3" aria-hidden="true" />
                    <span>Scroll</span>
                  </button>
                  <button
                    type="button"
                    data-testid="report-mode-single-btn"
                    onClick={() => {
                      setViewMode('single');
                      const topEl = document.getElementById('report-preview-top');
                      if (topEl) topEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className={`inline-flex cursor-pointer items-center gap-1 rounded px-2 py-0.5 font-semibold whitespace-nowrap transition-colors ${
                      viewMode === 'single'
                        ? 'bg-white text-[#0A2540] border border-[#E3E8EE]'
                        : 'text-[#425466] hover:text-[#0A2540]'
                    }`}
                  >
                    <BookOpen className="h-3 w-3" aria-hidden="true" />
                    <span>Page</span>
                  </button>
                </div>

                {/* Focus Mode (hide left editor sidebar) */}
                <button
                  type="button"
                  data-testid="report-focus-btn"
                  onClick={() => setFocusMode((f) => !f)}
                  className={`inline-flex cursor-pointer items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-semibold whitespace-nowrap transition-colors ${
                    focusMode
                      ? 'border-[#0077E6] bg-[#EFF6FF] text-[#0077E6]'
                      : 'border-[#E3E8EE] bg-[#F6F9FC] text-[#425466] hover:text-[#0A2540]'
                  }`}
                >
                  {focusMode ? (
                    <>
                      <Minimize2 className="h-3 w-3" aria-hidden="true" />
                      <span>Show Editor</span>
                    </>
                  ) : (
                    <>
                      <Maximize2 className="h-3 w-3" aria-hidden="true" />
                      <span className="hidden sm:inline">Focus</span>
                    </>
                  )}
                </button>

                {/* Zoom Controls */}
                <div className="inline-flex items-center gap-0.5 rounded-md border border-[#E3E8EE] bg-[#F6F9FC] p-0.5 text-[11px]">
                  {[0.42, 0.65, 0.85, 1].map((z) => (
                    <button
                      key={z}
                      type="button"
                      onClick={() => setZoom(z)}
                      className={`cursor-pointer rounded px-1.5 sm:px-2 py-0.5 font-mono tabular-nums ${
                        zoom === z
                          ? 'bg-white text-[#0A2540] border border-[#E3E8EE] font-semibold'
                          : 'text-[#425466] hover:text-[#0A2540]'
                      }`}
                    >
                      {z === 0.42 ? 'Fit' : `${Math.round(z * 100)}%`}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Row 2: Single-Page Prev/Next + Page Selector */}
            {viewMode === 'single' && (
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E3E8EE] pt-1.5">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    data-testid="report-prev-page-btn"
                    onClick={handlePrevPage}
                    disabled={activeIdx <= 0}
                    className="inline-flex cursor-pointer items-center gap-1 rounded border border-[#E3E8EE] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0A2540] hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    data-testid="report-next-page-btn"
                    onClick={handleNextPage}
                    disabled={activeIdx >= pages.length - 1}
                    className="inline-flex cursor-pointer items-center gap-1 rounded border border-[#E3E8EE] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0A2540] hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <label className="inline-flex items-center gap-2 text-[11px] text-[#425466] min-w-0 max-w-full">
                  <span className="sr-only">Select page</span>
                  <select
                    data-testid="report-page-select"
                    value={activePageId}
                    onChange={(e) => handleJump(e.target.value)}
                    className="max-w-[260px] rounded border border-[#E3E8EE] bg-[#F6F9FC] px-2 py-1 text-[11px] font-semibold text-[#0A2540] focus:border-[#0077E6] focus:outline-none"
                  >
                    {pages.map((p, idx) => (
                      <option key={p.id} value={p.id}>
                        {idx + 1}/{pages.length} · [{p.label}] {p.shortTitle}
                      </option>
                    ))}
                  </select>
                </label>

                <span className="hidden md:inline text-[11px] text-[#64748B]">
                  Use ← / → keys to flip pages · PDF export always prints all {pages.length} pages
                </span>
              </div>
            )}

            {/* Row 3: Section Jump Pills */}
            <div className="flex flex-wrap gap-1 border-t border-[#E3E8EE] pt-1.5">
              {visibleJumpLinks.map((item) => {
                const compactLabel = item.label
                  .replace('Certificate', 'Cert.')
                  .replace('Declaration', 'Decl.')
                  .replace('References', 'Refs')
                  .replace('Appendix A', 'App. A')
                  .replace('Appendix B', 'App. B');
                return (
                  <button
                    key={item.id}
                    type="button"
                    title={item.label}
                    onClick={() => handleJump(item.id)}
                    className={`cursor-pointer rounded border px-1.5 py-0.5 text-[10.5px] font-medium whitespace-nowrap transition-colors ${
                      activePageId === item.id
                        ? 'border-[#0077E6] bg-[#EFF6FF] text-[#0077E6]'
                        : 'border-[#E3E8EE] bg-[#F6F9FC] text-[#425466] hover:text-[#0A2540]'
                    }`}
                  >
                    {compactLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Scrollable A4 Sheets Backdrop */}
          <div className="w-full max-w-full rounded-xl border border-[#CBD5E1] bg-[#E2E8F0] p-2 sm:p-6 overflow-x-auto print:border-0 print:bg-white print:p-0 print:overflow-visible">
            <div
              className="report-zoom-shell mx-auto"
              style={{
                width: '210mm',
                zoom,
              }}
            >
              <ReportTemplateRenderer
                meta={meta}
                viewMode={viewMode}
                activePageId={activePageId}
                onJumpToId={handleJump}
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
