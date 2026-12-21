import test from 'node:test';
import assert from 'node:assert/strict';
import { PAGE_TRANSLATIONS } from '../data/pages';
import { DOCS } from '../data/schemes';
import {
  createSubmissionRefId,
  isValidAppView,
  parseViewFromHash,
  validateContactForm,
} from './contactValidation';

test('Latest Academic Guides contains accurate AY 2026-27 SSP deadlines & closed notice in EN and KN', () => {
  for (const lang of ['en', 'kn'] as const) {
    const guides = PAGE_TRANSLATIONS[lang].guides;
    assert.equal(guides.sspDeadlines.length, 4);

    const activeCount = guides.sspDeadlines.filter((d) => d.status === 'active').length;
    const closedCount = guides.sspDeadlines.filter((d) => d.status === 'closed').length;
    assert.equal(activeCount, 3);
    assert.equal(closedCount, 1);

    const allDates = guides.sspDeadlines.map((d) => d.deadlineDate).join(' ');
    assert.match(allDates, /30, 2026/);
    assert.match(allDates, /31, 2026/);
    assert.match(allDates, /31, 2027/);
    assert.match(guides.closedAlertBody, /30, 2026/);
    assert.equal(guides.nspUpdates.length, 2);
    assert.equal(guides.quickChecklist.length, 4);

    for (const item of guides.quickChecklist) {
      assert.ok(DOCS[item.docId], `Missing DOCS entry for ${item.docId}`);
      assert.ok(item.verifyUrl.startsWith('https://'));
    }
  }
});

test('About Us includes CIT Bengaluru, course 1BCP308, SDG 4, and all three team members in EN and KN', () => {
  for (const lang of ['en', 'kn'] as const) {
    const about = PAGE_TRANSLATIONS[lang].about;
    assert.match(about.courseCodeValue, /1BCP308/);
    assert.match(about.sdgValue, /SDG 4/);
    assert.equal(about.teamMembers.length, 3);

    const codes = about.teamMembers.map((m) => m.code);
    assert.deepEqual(codes, ['DIP02', 'DIP05', 'DIP07']);

    const names = about.teamMembers.map((m) => m.name).join(' | ');
    assert.match(names, /Adarsh Yalagoud/);
    assert.match(names, /Charan A/);
    assert.match(names, /Dhileep Kumar GM/);
  }
});

test('Contact official portals, Terms 4 points, Disclaimer, and Privacy Policy are complete in EN and KN', () => {
  for (const lang of ['en', 'kn'] as const) {
    const pageSet = PAGE_TRANSLATIONS[lang];
    const portalUrls = pageSet.contact.officialPortals.map((p) => p.url);
    assert.deepEqual(portalUrls, [
      'https://ssp.postmatric.karnataka.gov.in/',
      'https://scholarships.gov.in/',
      'https://sevasindhu.karnataka.gov.in/',
    ]);

    assert.equal(pageSet.terms.points.length, 4);
    assert.equal(pageSet.disclaimer.cards.length, 3);
    assert.equal(pageSet.privacy.storageItems.length, 3);
  }
});

test('validateContactForm rejects invalid inputs and accepts valid reports', () => {
  const emptyResult = validateContactForm({
    name: '   ',
    email: 'not-an-email',
    topic: 'outdated_deadline',
    schemeName: '',
    details: 'short',
  });
  assert.equal(emptyResult.valid, false);
  assert.equal(emptyResult.errors.name, 'nameRequired');
  assert.equal(emptyResult.errors.email, 'invalidEmail');
  assert.equal(emptyResult.errors.details, 'detailsTooShort');

  const validWithoutEmail = validateContactForm({
    name: 'Rakshith K',
    email: '',
    topic: 'outdated_deadline',
    schemeName: 'Karnataka SSP OBC',
    details: 'Please update the portal extension circular for December 2026.',
  });
  assert.equal(validWithoutEmail.valid, true);
  assert.deepEqual(validWithoutEmail.errors, {});

  const validWithEmail = validateContactForm({
    name: 'Ananya',
    email: 'ananya@example.edu.in',
    topic: 'general_feedback',
    schemeName: '',
    details: 'Very clear bilingual checklist for PUC students.',
  });
  assert.equal(validWithEmail.valid, true);
});

test('view hash helpers validate routes safely with checker fallback', () => {
  assert.equal(isValidAppView('guides'), true);
  assert.equal(isValidAppView('privacy'), true);
  assert.equal(isValidAppView('unknown-page'), false);

  assert.equal(parseViewFromHash('#/guides'), 'guides');
  assert.equal(parseViewFromHash('#about'), 'about');
  assert.equal(parseViewFromHash('#results-section'), 'checker');
  assert.equal(parseViewFromHash(''), 'checker');

  const ref = createSubmissionRefId(new Date('2026-12-18T10:15:30.042Z'));
  assert.equal(ref, 'SM-20261218-042');
});
