import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_REPORT_METADATA,
  REPORT_JUMP_LINKS,
  REPORT_REFERENCES,
} from '../data/reportTemplate';
import { DEMO_PRESETS, SCHEMES } from '../data/schemes';
import { getReportPageDescriptors } from '../components/ReportDocument';
import { isValidAppView, parseViewFromHash } from './contactValidation';
import { evaluateAllSchemes } from './matching';
import {
  computeRealReportMetrics,
  formatGuideName,
  formatStudentListInline,
  getDeclarationPronoun,
  REPORT_APPENDIX_PAGES,
  REPORT_BODY_CORE_PAGES,
  REPORT_FRONT_PAGE_COUNT,
  REPORT_LIST_OF_FIGURES,
  REPORT_LIST_OF_TABLES,
  REPORT_REF_DATE,
  REPORT_TOC_PAGE_1,
  REPORT_TOC_PAGE_2,
} from './reportPagination';

test('formatStudentListInline formats empty, single, and multiple students cleanly', () => {
  assert.equal(formatStudentListInline([]), 'Student Name (USN)');
  assert.equal(
    formatStudentListInline([{ name: '  Asha R  ', usn: '  1CD24CS001 ' }]),
    'Asha R (1CD24CS001)'
  );
  assert.equal(
    formatStudentListInline([{ name: 'Asha R', usn: '   ' }]),
    'Asha R'
  );
  assert.equal(
    formatStudentListInline([
      { name: 'Adarsh Yalagoud', usn: 'DIP02' },
      { name: 'Charan A', usn: 'DIP05' },
      { name: 'Dhileep Kumar GM', usn: 'DIP07' },
    ]),
    'Adarsh Yalagoud (DIP02), Charan A (DIP05), Dhileep Kumar GM (DIP07)'
  );
});

test('formatGuideName ensures a trailing dot after common honorifics', () => {
  assert.equal(formatGuideName('Mr Surya B S'), 'Mr. Surya B S');
  assert.equal(formatGuideName('Mr. Surya B S'), 'Mr. Surya B S');
  assert.equal(formatGuideName('dr  shreekanth m prabhu'), 'Dr. shreekanth m prabhu');
  assert.equal(formatGuideName('Mrs Kavitha'), 'Mrs. Kavitha');
  assert.equal(formatGuideName(''), 'Mr. Surya B S');
});

test('getDeclarationPronoun switches between singular I/me/my and plural We/us/our', () => {
  const single = getDeclarationPronoun([{ name: 'Surya B S', usn: '1CD24SCS16' }]);
  assert.equal(single.singular, true);
  assert.equal(single.subject, 'I');
  assert.equal(single.object, 'me');
  assert.equal(single.possessive, 'my');

  const team = getDeclarationPronoun([
    { name: 'Adarsh Yalagoud', usn: 'DIP02' },
    { name: 'Charan A', usn: 'DIP05' },
  ]);
  assert.equal(team.singular, false);
  assert.equal(team.subject, 'We');
  assert.equal(team.object, 'us');
  assert.equal(team.possessive, 'our');

  const ignoresBlank = getDeclarationPronoun([
    { name: 'Only Student', usn: 'DIP01' },
    { name: '   ', usn: 'DIP02' },
  ]);
  assert.equal(ignoresBlank.singular, true);
});

test('computeRealReportMetrics derives exact live counts, deadline splits, and benefit highlights', () => {
  const metrics = computeRealReportMetrics(REPORT_REF_DATE);
  assert.equal(metrics.totalSchemes, SCHEMES.length);
  assert.equal(metrics.totalSchemes, 20);

  const portalSum =
    metrics.portalCounts['Karnataka SSP'] +
    metrics.portalCounts['National Portal (NSP)'] +
    metrics.portalCounts['Seva Sindhu / Welfare'];
  assert.equal(portalSum, metrics.totalSchemes);

  const deadlineSum =
    metrics.activeDeadlineCount +
    metrics.closedPhaseOneCount +
    metrics.rollingCount;
  assert.equal(deadlineSum, metrics.totalSchemes);
  assert.equal(
    metrics.closingSoonCount + metrics.activeLaterCount,
    metrics.activeDeadlineCount
  );
  assert.equal(metrics.benefitHighlights.length, 8);
  assert.ok(
    metrics.benefitHighlights[0].maxAnnualInr >=
      metrics.benefitHighlights[7].maxAnnualInr
  );
  assert.equal(metrics.totalUniqueDocs, 14);

  assert.equal(metrics.presetResults.length, DEMO_PRESETS.length);
  for (const preset of DEMO_PRESETS) {
    const liveEvals = evaluateAllSchemes(SCHEMES, preset.profile, REPORT_REF_DATE);
    const liveMatched = liveEvals.filter((e) => e.isMatched);
    const row = metrics.presetResults.find((r) => r.id === preset.id);
    assert.ok(row, `Missing preset row for ${preset.id}`);
    assert.equal(row.matchedCount, liveMatched.length);
    assert.equal(
      row.sspCount + row.nspCount + row.sevaCount,
      row.matchedCount
    );
  }
});

test('36-page report descriptors, 20 references, 14 figures, 15 tables, and defaults are valid', () => {
  assert.equal(REPORT_FRONT_PAGE_COUNT, 9);
  assert.equal(REPORT_BODY_CORE_PAGES, 24);
  assert.equal(REPORT_APPENDIX_PAGES, 3);

  const withAppendices = getReportPageDescriptors(true);
  const withoutAppendices = getReportPageDescriptors(false);
  assert.equal(withAppendices.length, 36);
  assert.equal(withoutAppendices.length, 33);
  assert.equal(withAppendices.filter((p) => p.group === 'front').length, 9);
  assert.equal(withAppendices.filter((p) => p.group === 'body').length, 27);

  // Ensure all descriptor IDs are unique
  assert.equal(new Set(withAppendices.map((p) => p.id)).size, 36);

  assert.equal(REPORT_REFERENCES.length, 20);
  assert.equal(REPORT_LIST_OF_FIGURES.length, 14);
  assert.equal(REPORT_LIST_OF_TABLES.length, 15);
  assert.equal(REPORT_JUMP_LINKS.length, 17);

  const validIds = new Set(withAppendices.map((p) => p.id));
  for (const entry of [...REPORT_TOC_PAGE_1, ...REPORT_TOC_PAGE_2]) {
    assert.ok(entry.title.trim().length > 0);
    assert.ok(entry.pageNo.trim().length > 0);
    assert.ok(validIds.has(entry.targetId), `Invalid TOC targetId: ${entry.targetId}`);
  }

  for (const item of [...REPORT_LIST_OF_FIGURES, ...REPORT_LIST_OF_TABLES]) {
    assert.ok(item.number.trim().length > 0);
    assert.ok(item.name.trim().length > 0);
    assert.ok(validIds.has(item.targetId), `Invalid list targetId: ${item.targetId}`);
  }

  assert.equal(isValidAppView('report'), true);
  assert.equal(parseViewFromHash('#report'), 'report');
  assert.equal(parseViewFromHash('#/report'), 'report');

  assert.equal(DEFAULT_REPORT_METADATA.includeAppendices, true);
  assert.equal(DEFAULT_REPORT_METADATA.templateVariant, 'cit_combined');
  assert.equal(DEFAULT_REPORT_METADATA.students.length, 3);
  assert.match(DEFAULT_REPORT_METADATA.courseLine, /1BCP308/);
  assert.equal(DEFAULT_REPORT_METADATA.guideName, 'Mr. Surya B S');
  assert.match(DEFAULT_REPORT_METADATA.hodName, /Shreekanth M Prabhu/);
  assert.match(DEFAULT_REPORT_METADATA.principalName, /B V Ravishankar/);
  assert.match(DEFAULT_REPORT_METADATA.chairmanName, /D\. K\. Mohan/);
});

test('CITech 2026–27 Part A, Part B, and Combined templates have valid unique pages and links', async () => {
  const { REPORT_ABBREVIATIONS, SDG_MAPPING_ROWS } = await import('../data/reportTemplate');
  const {
    CIT_LIST_OF_FIGURES,
    CIT_LIST_OF_TABLES,
    CIT_TOC_PAGE_1,
    CIT_TOC_PAGE_2,
    getCitPartAPageDescriptors,
  } = await import('../components/ReportCitPartA');
  const { getCitPartBPageDescriptors } = await import('../components/ReportCitPartB');
  const {
    getTemplateJumpLinks,
    getTemplatePageDescriptors,
    REPORT_TEMPLATE_OPTIONS,
  } = await import('../components/ReportTemplateRenderer');

  assert.equal(REPORT_TEMPLATE_OPTIONS.length, 4);

  const partA = getCitPartAPageDescriptors(true);
  const partANoGuide = getCitPartAPageDescriptors(false);
  const partB = getCitPartBPageDescriptors();

  assert.equal(partA.length, 11);
  assert.equal(partANoGuide.length, 10);
  assert.equal(partB.length, 27);

  const combined = getTemplatePageDescriptors({
    templateVariant: 'cit_combined',
    includeAppendices: true,
    includeGuidelinesInCombined: false,
  });
  const combinedWithGuide = getTemplatePageDescriptors({
    templateVariant: 'cit_combined',
    includeAppendices: true,
    includeGuidelinesInCombined: true,
  });
  assert.equal(combined.length, 37);
  assert.equal(combinedWithGuide.length, 38);
  assert.equal(new Set(combinedWithGuide.map((p) => p.id)).size, 38);

  const validCombinedIds = new Set(combinedWithGuide.map((p) => p.id));
  for (const entry of [...CIT_TOC_PAGE_1, ...CIT_TOC_PAGE_2]) {
    assert.ok(validCombinedIds.has(entry.targetId), `Invalid CIT TOC targetId: ${entry.targetId}`);
  }
  for (const item of [...CIT_LIST_OF_FIGURES, ...CIT_LIST_OF_TABLES]) {
    assert.ok(validCombinedIds.has(item.targetId), `Invalid CIT list targetId: ${item.targetId}`);
  }
  for (const link of getTemplateJumpLinks({
    templateVariant: 'cit_combined',
    includeAppendices: true,
    includeGuidelinesInCombined: true,
  })) {
    assert.ok(validCombinedIds.has(link.id), `Invalid jump link id: ${link.id}`);
  }

  // Abbreviations must be unique and strictly alphabetical (A–Z)
  assert.ok(REPORT_ABBREVIATIONS.length >= 25);
  const abbrKeys = REPORT_ABBREVIATIONS.map((r) => r.abbr.toLowerCase());
  assert.equal(new Set(abbrKeys).size, abbrKeys.length);
  const sorted = [...abbrKeys].sort((a, b) => a.localeCompare(b));
  assert.deepEqual(abbrKeys, sorted);

  // SDG Mapping must lead with real SchemeMatch goals including SDG 4
  assert.equal(SDG_MAPPING_ROWS.length, 5);
  assert.ok(SDG_MAPPING_ROWS.some((row) => row.sdgNo === 'SDG 4'));
  for (const row of SDG_MAPPING_ROWS) {
    assert.ok(row.goal.trim().length > 0);
    assert.ok(row.relevance.trim().length > 20);
  }
});

