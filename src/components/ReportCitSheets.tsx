import React from 'react';
import type { ReportMetadata } from '../data/reportTemplate';

interface CitDoubleFrontPageProps {
  id: string;
  pageNumber?: string;
  pageNumberColor?: string;
  hiddenInSingle: boolean;
  children: React.ReactNode;
}

/**
 * Official CITech 2026–27 Part A A4 sheet with double-line black border frame
 * and optional uppercase Roman numeral footer (II–X).
 */
export const CitDoubleFrontPage: React.FC<CitDoubleFrontPageProps> = ({
  id,
  pageNumber,
  pageNumberColor = '#1F4E79',
  hiddenInSingle,
  children,
}) => (
  <article
    id={id}
    data-report-page-id={id}
    className={`report-page report-cit-front-page scroll-mt-44 mx-auto bg-white text-black shadow-[0_2px_14px_rgba(10,37,64,0.12)] print:shadow-none ${
      hiddenInSingle ? 'hidden print:flex' : 'flex'
    }`}
    aria-label={id}
  >
    <div className="report-cit-front-frame flex flex-col justify-between h-full">
      <div className="flex-1 flex flex-col min-h-0">{children}</div>
      {pageNumber && (
        <div
          className="text-center text-[10.8pt] font-semibold pt-2 tracking-[0.04em]"
          style={{ color: pageNumberColor }}
        >
          {pageNumber}
        </div>
      )}
    </div>
  </article>
);

interface CitDoubleBodyPageProps {
  id: string;
  pageNo: number;
  meta: ReportMetadata;
  hiddenInSingle: boolean;
  children: React.ReactNode;
}

/**
 * Official CITech 2026–27 Part B A4 sheet with double-line maroon header/footer rules.
 * Header: PROJECT TITLE (left) | 2026-27 (right)
 * Footer: DEPT. of CSE, CIT, Bengaluru (left) | Page N (right)
 */
export const CitDoubleBodyPage: React.FC<CitDoubleBodyPageProps> = ({
  id,
  pageNo,
  meta,
  hiddenInSingle,
  children,
}) => (
  <article
    id={id}
    data-report-page-id={id}
    className={`report-page report-cit-body-page scroll-mt-44 mx-auto bg-white text-black shadow-[0_2px_14px_rgba(10,37,64,0.12)] print:shadow-none ${
      hiddenInSingle ? 'hidden print:flex' : 'flex'
    }`}
    aria-label={`${id} (Page ${pageNo})`}
  >
    <header className="mb-3.5 shrink-0">
      <div className="flex items-baseline justify-between gap-4 pb-1 text-[9.2pt] font-bold uppercase tracking-[0.015em] text-black">
        <span className="truncate">{meta.shortHeaderTitle}</span>
        <span className="shrink-0 tabular-nums">{meta.academicYearFooter}</span>
      </div>
      <div className="report-cit-rule" />
    </header>

    <div className="report-prose flex-1 flex flex-col min-h-0 text-[11pt] leading-[1.58]">
      {children}
    </div>

    <footer className="mt-3.5 shrink-0">
      <div className="report-cit-rule" />
      <div className="flex items-baseline justify-between gap-4 pt-1.5 text-[9.5pt] font-semibold text-black">
        <span>
          DEPT. of {meta.departmentShort || 'CSE'}, CIT, Bengaluru
        </span>
        <span className="tabular-nums">Page {pageNo}</span>
      </div>
    </footer>
  </article>
);

export const CitChapterHeading: React.FC<{
  number: number;
  title: string;
}> = ({ number, title }) => (
  <div className="mb-3.5">
    <div className="text-[16pt] font-bold tracking-[0.02em] text-cit-heading leading-tight">
      CHAPTER-{number}
    </div>
    <h2 className="text-[14pt] font-bold uppercase text-center tracking-[0.03em] text-cit-heading mt-1.5 mb-2 leading-tight">
      {title}
    </h2>
  </div>
);

export const CitSectionHeading: React.FC<{
  code: string;
  title: string;
  className?: string;
}> = ({ code, title, className = '' }) => (
  <h3 className={`text-[12.4pt] font-bold text-cit-heading mt-3 mb-1.5 ${className}`}>
    {code} {title}
  </h3>
);

export const CitSubHeading: React.FC<{
  code: string;
  title: string;
  className?: string;
}> = ({ code, title, className = '' }) => (
  <h4 className={`text-[11.2pt] font-bold text-cit-heading mt-2.5 mb-1 ${className}`}>
    {code} {title}
  </h4>
);
