import React from 'react';
import {
  REPORT_JUMP_LINKS,
  type ReportMetadata,
  type ReportSectionRef,
  type ReportTemplateVariant,
} from '../data/reportTemplate';
import {
  getReportPageDescriptors,
  ReportDocument,
  type ReportPageDescriptor,
} from './ReportDocument';
import { getCitPartAPageDescriptors, ReportCitPartA } from './ReportCitPartA';
import { getCitPartBPageDescriptors, ReportCitPartB } from './ReportCitPartB';

export interface TemplateOptionMeta {
  id: ReportTemplateVariant;
  shortLabel: string;
  title: string;
  subtitle: string;
  fileStem: string;
}

export const REPORT_TEMPLATE_OPTIONS: TemplateOptionMeta[] = [
  {
    id: 'cit_combined',
    shortLabel: 'Combined (A + B)',
    title: 'CITech 2026–27 Combined Report (Part A + Part B)',
    subtitle: 'Official 1BCP308 single-PDF submission joining double-bordered Part A and maroon-ruled Part B.',
    fileStem: 'SchemeMatch_CITech_1BCP308_Combined',
  },
  {
    id: 'cit_part_a',
    shortLabel: 'Part A (Front)',
    title: 'CITech 2026–27 Part A — Front Matter Only',
    subtitle: 'Guidelines, Cover, Certificate (II), Declaration (III), Ack (IV), Abstract (V), TOC, LOF, LOT & Abbreviations (X).',
    fileStem: 'SchemeMatch_CITech_1BCP308_PartA',
  },
  {
    id: 'cit_part_b',
    shortLabel: 'Part B (Body)',
    title: 'CITech 2026–27 Part B — Body & Appendices Only',
    subtitle: '7 chapters, 20 IEEE references, SDG Mapping table, and Appendices I–III with double maroon rules.',
    fileStem: 'SchemeMatch_CITech_1BCP308_PartB',
  },
  {
    id: 'classic',
    shortLabel: 'Classic (36p)',
    title: 'Classic CITech / VTU 6-Chapter Report (36 Pages)',
    subtitle: 'Single-boxed front matter and brown-ruled chapters with optional Appendices A & B.',
    fileStem: 'SchemeMatch_CITech_VTU_Classic',
  },
];

export function getTemplateOptionMeta(
  variant: ReportTemplateVariant
): TemplateOptionMeta {
  return (
    REPORT_TEMPLATE_OPTIONS.find((item) => item.id === variant) ??
    REPORT_TEMPLATE_OPTIONS[0]
  );
}

export function getTemplatePageDescriptors(
  meta: Pick<
    ReportMetadata,
    'templateVariant' | 'includeAppendices' | 'includeGuidelinesInCombined'
  >
): ReportPageDescriptor[] {
  switch (meta.templateVariant) {
    case 'cit_part_a':
      return getCitPartAPageDescriptors(true);
    case 'cit_part_b':
      return getCitPartBPageDescriptors();
    case 'cit_combined':
      return [
        ...getCitPartAPageDescriptors(meta.includeGuidelinesInCombined),
        ...getCitPartBPageDescriptors(),
      ];
    case 'classic':
    default:
      return getReportPageDescriptors(meta.includeAppendices);
  }
}

export function getTemplateJumpLinks(
  meta: Pick<
    ReportMetadata,
    'templateVariant' | 'includeAppendices' | 'includeGuidelinesInCombined'
  >
): ReportSectionRef[] {
  const partALinks: ReportSectionRef[] = [
    ...(meta.templateVariant === 'cit_part_a' || meta.includeGuidelinesInCombined
      ? [{ id: 'cit-guidelines', label: 'Guide', pageGroup: 'front' as const, pageLabel: '1' }]
      : []),
    { id: 'cit-cover', label: 'Cover', pageGroup: 'front', pageLabel: 'Cover' },
    { id: 'cit-cert', label: 'Cert.', pageGroup: 'front', pageLabel: 'II' },
    { id: 'cit-decl', label: 'Decl.', pageGroup: 'front', pageLabel: 'III' },
    { id: 'cit-ack', label: 'Ack.', pageGroup: 'front', pageLabel: 'IV' },
    { id: 'cit-abstract', label: 'Abstract', pageGroup: 'front', pageLabel: 'V' },
    { id: 'cit-toc', label: 'TOC', pageGroup: 'front', pageLabel: 'VI–VII' },
    { id: 'cit-lof', label: 'Figures', pageGroup: 'front', pageLabel: 'VIII' },
    { id: 'cit-lot', label: 'Tables', pageGroup: 'front', pageLabel: 'IX' },
    { id: 'cit-abbr', label: 'Abbr.', pageGroup: 'front', pageLabel: 'X' },
  ];

  const partBLinks: ReportSectionRef[] = [
    { id: 'cit-ch1', label: 'Ch 1', pageGroup: 'body', pageLabel: '1–2' },
    { id: 'cit-ch2', label: 'Ch 2', pageGroup: 'body', pageLabel: '3–5' },
    { id: 'cit-ch3', label: 'Ch 3', pageGroup: 'body', pageLabel: '6–7' },
    { id: 'cit-ch4', label: 'Ch 4', pageGroup: 'body', pageLabel: '8–11' },
    { id: 'cit-ch5', label: 'Ch 5', pageGroup: 'body', pageLabel: '12–14' },
    { id: 'cit-ch6', label: 'Ch 6', pageGroup: 'body', pageLabel: '15–19' },
    { id: 'cit-ch7', label: 'Ch 7', pageGroup: 'body', pageLabel: '20' },
    { id: 'cit-refs', label: 'Refs', pageGroup: 'body', pageLabel: '21–22' },
    { id: 'cit-sdg', label: 'SDG', pageGroup: 'body', pageLabel: '23' },
    { id: 'cit-app1a', label: 'App I', pageGroup: 'body', pageLabel: '24–25' },
    { id: 'cit-app2', label: 'App II', pageGroup: 'body', pageLabel: '26' },
    { id: 'cit-app3', label: 'App III', pageGroup: 'body', pageLabel: '27' },
  ];

  switch (meta.templateVariant) {
    case 'cit_part_a':
      return partALinks;
    case 'cit_part_b':
      return partBLinks;
    case 'cit_combined':
      return [...partALinks, ...partBLinks];
    case 'classic':
    default:
      return REPORT_JUMP_LINKS.filter(
        (item) => !item.requiresAppendices || meta.includeAppendices
      );
  }
}

interface ReportTemplateRendererProps {
  meta: ReportMetadata;
  viewMode: 'continuous' | 'single';
  activePageId: string;
  onJumpToId?: (id: string) => void;
}

export const ReportTemplateRenderer: React.FC<ReportTemplateRendererProps> = ({
  meta,
  viewMode,
  activePageId,
  onJumpToId,
}) => {
  const isHidden = (id: string) => viewMode === 'single' && activePageId !== id;

  if (meta.templateVariant === 'classic') {
    return (
      <ReportDocument
        meta={meta}
        viewMode={viewMode}
        activePageId={activePageId}
        onJumpToId={onJumpToId}
      />
    );
  }

  return (
    <div className="report-doc-container space-y-6 print:space-y-0">
      {(meta.templateVariant === 'cit_part_a' || meta.templateVariant === 'cit_combined') && (
        <ReportCitPartA
          meta={meta}
          includeGuidelines={
            meta.templateVariant === 'cit_part_a' || meta.includeGuidelinesInCombined
          }
          isHidden={isHidden}
          onJumpToId={onJumpToId}
        />
      )}
      {(meta.templateVariant === 'cit_part_b' || meta.templateVariant === 'cit_combined') && (
        <ReportCitPartB meta={meta} isHidden={isHidden} />
      )}
    </div>
  );
};
