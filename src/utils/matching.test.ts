import test from 'node:test';
import assert from 'node:assert/strict';
import { DEMO_PRESETS, SCHEMES } from '../data/schemes';
import {
  calculateSummaryStats,
  doesIncomeMatch,
  evaluateAllSchemes,
  filterAndSortEvaluations,
  filterEvaluations,
  getDeadlineUrgency,
  getDocumentProgress,
  parseProfileFromQuery,
  serializeProfileToQuery,
} from './matching';

const REF_DATE = new Date('2026-12-18T00:00:00Z');

test('dataset contains all 20 distinct schemes with required fields', () => {
  assert.equal(SCHEMES.length, 20);
  const ids = new Set(SCHEMES.map((s) => s.id));
  assert.equal(ids.size, 20);
  for (const scheme of SCHEMES) {
    assert.ok(scheme.title.en.length > 0 && scheme.title.kn.length > 0);
    assert.ok(scheme.shortDescription.en.length > 0 && scheme.shortDescription.kn.length > 0);
    assert.ok(scheme.officialUrl.startsWith('https://'));
    assert.ok(scheme.requiredDocuments.length > 0);
  }
});

test('income boundary matching respects strict ₹2.5L and ₹8L ceilings', () => {
  assert.equal(doesIncomeMatch('below_1', 2.5), true);
  assert.equal(doesIncomeMatch('1_to_2.5', 2.5), true);
  assert.equal(doesIncomeMatch('2.5_to_5', 2.5), false);
  assert.equal(doesIncomeMatch('2.5_to_5', 4.5), true);
  assert.equal(doesIncomeMatch('5_to_8', 8.0), true);
  assert.equal(doesIncomeMatch('above_8', 8.0), false);
  assert.equal(doesIncomeMatch('above_8', null), true);
});

test('Demo 1 (B.E. Student OBC ₹2L Karnataka) excludes PwD and Labour-only schemes by default', () => {
  const preset = DEMO_PRESETS.find((p) => p.id === 'be-obc-ka')!;
  const evals = evaluateAllSchemes(SCHEMES, preset.profile, REF_DATE);
  const matchedIds = new Set(evals.filter((e) => e.isMatched).map((e) => e.scheme.id));

  assert.equal(matchedIds.has('ssp-obc-postmatric'), true);
  assert.equal(matchedIds.has('ssp-vidyasiri'), true);
  assert.equal(matchedIds.has('ssp-dte-technical'), true);
  assert.equal(matchedIds.has('nsp-pm-yasasvi'), true);
  assert.equal(matchedIds.has('nsp-central-sector'), true);

  // Precision filters prevent false positives when PwD/Labour aren't selected
  assert.equal(matchedIds.has('nsp-aicte-saksham'), false);
  assert.equal(matchedIds.has('nsp-pwd-postmatric'), false);
  assert.equal(matchedIds.has('seva-construction-workers'), false);
  assert.equal(matchedIds.has('welfare-klwb-scholarship'), false);
});

test('precision toggles enable PwD, construction worker, and merit-score filtering accurately', () => {
  const base = DEMO_PRESETS[0].profile;

  const pwdProfile = { ...base, hasDisabilityPwD: true };
  const pwdIds = new Set(
    evaluateAllSchemes(SCHEMES, pwdProfile, REF_DATE)
      .filter((e) => e.isMatched)
      .map((e) => e.scheme.id)
  );
  assert.equal(pwdIds.has('nsp-aicte-saksham'), true);
  assert.equal(pwdIds.has('nsp-pwd-postmatric'), true);

  const workerProfile = { ...base, parentOccupation: 'construction_worker' as const };
  const workerIds = new Set(
    evaluateAllSchemes(SCHEMES, workerProfile, REF_DATE)
      .filter((e) => e.isMatched)
      .map((e) => e.scheme.id)
  );
  assert.equal(workerIds.has('seva-construction-workers'), true);
  assert.equal(workerIds.has('welfare-klwb-scholarship'), false);

  const lowMarksProfile = { ...base, previousMarksBand: 'below_60' as const };
  const lowMarksIds = new Set(
    evaluateAllSchemes(SCHEMES, lowMarksProfile, REF_DATE)
      .filter((e) => e.isMatched)
      .map((e) => e.scheme.id)
  );
  assert.equal(lowMarksIds.has('nsp-central-sector'), false);
});

test('Demo 2 (Girl Engineering Student General ₹4L) matches AICTE Pragati ₹50,000/yr', () => {
  const preset = DEMO_PRESETS.find((p) => p.id === 'girl-eng-gen')!;
  const evals = evaluateAllSchemes(SCHEMES, preset.profile, REF_DATE);
  const pragati = evals.find((e) => e.scheme.id === 'nsp-aicte-pragati')!;
  assert.equal(pragati.isMatched, true);
  assert.equal(pragati.effectiveAnnualEstimateInr, 50000);

  const stats = calculateSummaryStats(evals);
  assert.equal(stats.maxAnnualSupportInr, 50000);
  assert.ok(stats.closingSoonCount >= 1);
});

test('Demo 3 (Diploma Hosteller SC ₹1.5L) uses ₹13,500 hosteller rate and excludes Vidyasiri day-scholar rule', () => {
  const preset = DEMO_PRESETS.find((p) => p.id === 'diploma-sc-hostel')!;
  const evals = evaluateAllSchemes(SCHEMES, preset.profile, REF_DATE);
  const scScheme = evals.find((e) => e.scheme.id === 'ssp-sc-postmatric')!;
  assert.equal(scScheme.isMatched, true);
  assert.equal(scScheme.effectiveAnnualEstimateInr, 13500);
  assert.match(scScheme.effectiveBenefitText.en, /13,500/);

  const vidyasiri = evals.find((e) => e.scheme.id === 'ssp-vidyasiri')!;
  assert.equal(vidyasiri.isMatched, false);
});

test('deadline urgency flags Dec 31, 2026 as closing soon relative to Dec 18, 2026', () => {
  const dec31 = getDeadlineUrgency('2026-12-31', REF_DATE);
  assert.equal(dec31.daysRemaining, 13);
  assert.equal(dec31.isClosingSoon, true);
  assert.equal(dec31.isExpired, false);

  const rolling = getDeadlineUrgency(null, REF_DATE);
  assert.equal(rolling.daysRemaining, null);
  assert.equal(rolling.isClosingSoon, false);
});

test('filtering and sorting supports portal tabs, savedOnly, deadline sort, and search', () => {
  const preset = DEMO_PRESETS[0];
  const evals = evaluateAllSchemes(SCHEMES, preset.profile, REF_DATE);

  const byDeadline = filterAndSortEvaluations(evals, {
    portalFilter: 'All',
    searchQuery: '',
    showAllSchemes: false,
    savedOnly: false,
    sortOrder: 'deadline',
    savedSchemes: {},
  });
  // Active upcoming deadline (Dec 31, 2026 -> 13 days) sorts ahead of closed Phase-1 (Nov 30, 2026 -> -18 days)
  assert.equal(byDeadline[0].urgency.daysRemaining, 13);
  const obcIndex = byDeadline.findIndex((e) => e.scheme.id === 'ssp-obc-postmatric');
  assert.ok(obcIndex > 0);
  assert.equal(byDeadline[obcIndex].urgency.isExpired, true);

  // Verify official AY 2026-27 schedule alignment across key schemes
  const byId = new Map(SCHEMES.map((s) => [s.id, s]));
  assert.equal(byId.get('ssp-minority-postmatric')?.deadlineIso, '2026-12-30');
  assert.equal(byId.get('ssp-st-postmatric')?.deadlineIso, '2026-12-31');
  assert.equal(byId.get('ssp-dte-technical')?.deadlineIso, '2026-12-31');
  assert.equal(byId.get('ssp-sc-postmatric')?.deadlineIso, '2027-01-31');
  assert.equal(byId.get('ssp-obc-postmatric')?.deadlineIso, '2026-11-30');
  assert.equal(byId.get('welfare-klwb-scholarship')?.officialUrl, 'https://klwbapps.karnataka.gov.in/');

  const onlySaved = filterAndSortEvaluations(evals, {
    portalFilter: 'All',
    searchQuery: '',
    showAllSchemes: false,
    savedOnly: true,
    sortOrder: 'saved',
    savedSchemes: { 'ssp-obc-postmatric': 'applied' },
  });
  assert.equal(onlySaved.length, 1);
  assert.equal(onlySaved[0].scheme.id, 'ssp-obc-postmatric');

  const searchVidyasiri = filterEvaluations(evals, {
    portalFilter: 'All',
    searchQuery: 'ವಿದ್ಯಾಸಿರಿ',
    showAllSchemes: true,
  });
  assert.equal(searchVidyasiri.length, 1);
  assert.equal(searchVidyasiri[0].scheme.id, 'ssp-vidyasiri');
});

test('URL query serialization and parsing round-trips profile and language cleanly', () => {
  const profile = {
    ...DEMO_PRESETS[1].profile,
    hasDisabilityPwD: true,
    parentOccupation: 'labour_welfare' as const,
  };
  const query = serializeProfileToQuery(profile, 'kn');
  const parsed = parseProfileFromQuery(`?${query}`, DEMO_PRESETS[0].profile);

  assert.equal(parsed.hasParams, true);
  assert.equal(parsed.lang, 'kn');
  assert.deepEqual(parsed.profile, profile);
});

test('document readiness progress calculates percentage accurately across shared doc IDs', () => {
  const obcScheme = SCHEMES.find((s) => s.id === 'ssp-obc-postmatric')!;
  const initial = getDocumentProgress(obcScheme, {});
  assert.equal(initial.ready, 0);
  assert.equal(initial.total, obcScheme.requiredDocuments.length);
  assert.equal(initial.percent, 0);

  const partial = getDocumentProgress(obcScheme, {
    aadhaar: true,
    nsp_otr: true,
    rd_caste_income: true,
  });
  assert.equal(partial.ready, 3);
  assert.equal(partial.percent, Math.round((3 / obcScheme.requiredDocuments.length) * 100));
});
