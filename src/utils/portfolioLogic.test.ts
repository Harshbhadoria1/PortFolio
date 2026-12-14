import test from 'node:test';
import assert from 'node:assert/strict';
import { CERTIFICATES_DATA, PROJECTS_DATA, SKILLS_DATA } from '../data/portfolioData';
import {
  filterProjects,
  filterSkills,
  formatGwaliorTime,
  getNextBugSquashRank,
  getVisibilityTabTitle,
  hasInjectionThreat,
  isSafeExternalUrl,
  pickDevExcuse,
  sanitizeTextInput,
  stepTrainingEpoch,
  validateContactForm,
} from './portfolioLogic';

test('filterSkills filters Analytics & BI, ML/DL, and Databases/DevOps categories cleanly', () => {
  const all = filterSkills(SKILLS_DATA, 'all');
  assert.equal(all.length, SKILLS_DATA.length);

  const analytics = filterSkills(SKILLS_DATA, 'analytics-bi');
  assert.ok(analytics.some((s) => s.id === 'powerbi'));
  assert.ok(analytics.some((s) => s.id === 'pandas'));
  assert.ok(analytics.every((s) => s.category === 'analytics-bi'));

  const ml = filterSkills(SKILLS_DATA, 'ml-dl');
  assert.ok(ml.some((s) => s.id === 'xgboost'));
  assert.ok(ml.some((s) => s.id === 'mlflow'));

  const devops = filterSkills(SKILLS_DATA, 'databases-devops');
  assert.ok(devops.some((s) => s.id === 'docker'));
  assert.ok(devops.some((s) => s.id === 'mysql'));
});

test('filterProjects filters accurately and certificates are populated', () => {
  const dataMl = filterProjects(PROJECTS_DATA, 'data-ml');
  assert.ok(dataMl.some((p) => p.id === 'netshield'));
  assert.ok(dataMl.every((p) => p.category === 'data-ml'));

  const dataEng = filterProjects(PROJECTS_DATA, 'data-engineering');
  assert.ok(dataEng.some((p) => p.id === 'olist-dw'));

  assert.ok(CERTIFICATES_DATA.length >= 10);
});

test('validateContactForm rejects invalid email, short messages, and injection threats', () => {
  const emptyResult = validateContactForm('', '');
  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.message);

  const xssResult = validateContactForm(
    'attacker@evil.com',
    '<script>alert("xss")</script> UNION SELECT * FROM users',
  );
  assert.equal(xssResult.valid, false);
  assert.ok(xssResult.errors.message);

  assert.equal(hasInjectionThreat('javascript:alert(1)'), true);
  assert.equal(hasInjectionThreat('{"$ne": null}'), true);
  assert.equal(sanitizeTextInput('<b>Hello</b>\0 World'), 'Hello World');
  assert.equal(isSafeExternalUrl('https://github.com/Harshbhadoria1/Network_Security'), true);
  assert.equal(isSafeExternalUrl('/Harsh_Bhadoria_Resume.pdf'), true);
  assert.equal(isSafeExternalUrl('javascript:alert(1)'), false);
  assert.equal(isSafeExternalUrl('//evil.example.com'), false);

  const validResult = validateContactForm('recruiter@company.com', 'Loved NetShield AI, let us connect!');
  assert.equal(validResult.valid, true);
  assert.equal(validResult.sanitizedEmail, 'recruiter@company.com');
  assert.deepEqual(validResult.errors, {});
});

test('stepTrainingEpoch reduces loss and increments epoch/accuracy deterministically', () => {
  const start = stepTrainingEpoch(
    { epoch: 1, lossHistory: [0.92], accuracy: 54.2, chaiCups: 1, statusNote: '' },
    'reset',
  );
  assert.equal(start.epoch, 1);

  const trained = stepTrainingEpoch(start, 'train');
  assert.equal(trained.epoch, 2);
  assert.ok(trained.lossHistory[1] < start.lossHistory[0]);
  assert.ok(trained.accuracy > start.accuracy);

  const chaiBoosted = stepTrainingEpoch(trained, 'chai');
  assert.equal(chaiBoosted.chaiCups, 2);
  assert.ok(chaiBoosted.accuracy > trained.accuracy);
});

test('pickDevExcuse cycles smoothly and getNextBugSquashRank scales', () => {
  const excuse = pickDevExcuse(0);
  assert.equal(excuse.index, 1);
  assert.ok(excuse.text.length > 10);

  assert.equal(getNextBugSquashRank(0), 'Untested Prod');
  assert.equal(getNextBugSquashRank(10), 'Pandas Wrangler');
  assert.equal(getNextBugSquashRank(30), 'Zero-Bug Grandmaster');
});

test('formatGwaliorTime returns non-empty IST time string', () => {
  const formatted = formatGwaliorTime(new Date('2026-11-16T10:30:00Z'));
  assert.ok(formatted.length >= 8);
});

test('getVisibilityTabTitle switches to come-back prompts when hidden and restores normal title', () => {
  const normal = 'Harsh Bhadoria — Data Analyst & Software Engineer';
  assert.equal(getVisibilityTabTitle(false, normal, 0), normal);
  assert.equal(getVisibilityTabTitle(false, normal, 3), normal);

  const awayZero = getVisibilityTabTitle(true, normal, 0);
  const awayOne = getVisibilityTabTitle(true, normal, 1);
  assert.ok(awayZero.toLowerCase().includes('come back'));
  assert.ok(awayOne.toLowerCase().includes('come back'));
  assert.notEqual(awayZero, awayOne);
  assert.equal(getVisibilityTabTitle(true, normal, 2), awayZero);
});
