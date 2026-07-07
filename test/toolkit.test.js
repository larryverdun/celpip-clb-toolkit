import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  normalizeLevel,
  celpipToCLB,
  clbDescriptor,
  skillGap,
  weakestSkills,
  studyPlan,
  SKILLS,
} from '../src/index.js';

test('normalizeLevel accepts numbers, numeric strings, and M', () => {
  assert.equal(normalizeLevel(9), 9);
  assert.equal(normalizeLevel('9'), 9);
  assert.equal(normalizeLevel('m'), 'M');
  assert.equal(normalizeLevel('M'), 'M');
});

test('normalizeLevel rejects out-of-range values', () => {
  assert.throws(() => normalizeLevel(13), RangeError);
  assert.throws(() => normalizeLevel(-1), RangeError);
  assert.throws(() => normalizeLevel('X'), RangeError);
});

test('celpipToCLB maps levels 1:1 and M to 0', () => {
  assert.equal(celpipToCLB(9), 9);
  assert.equal(celpipToCLB('7'), 7);
  assert.equal(celpipToCLB('M'), 0);
});

test('clbDescriptor returns stage and description', () => {
  const d = clbDescriptor(9);
  assert.equal(d.clb, 9);
  assert.equal(d.stage, 'III');
  assert.equal(d.stageName, 'Advanced proficiency');
  assert.ok(d.description.length > 0);
});

test('clbDescriptor handles below-benchmark and rejects bad input', () => {
  assert.equal(clbDescriptor(0).stage, null);
  assert.throws(() => clbDescriptor(13), RangeError);
});

test('skillGap reports per-skill gaps and met flags', () => {
  const gaps = skillGap(
    { listening: 8, reading: 9, writing: 7, speaking: 10 },
    9
  );
  const bySkill = Object.fromEntries(gaps.map((g) => [g.skill, g]));
  assert.equal(bySkill.listening.gap, 1);
  assert.equal(bySkill.listening.met, false);
  assert.equal(bySkill.reading.gap, 0);
  assert.equal(bySkill.reading.met, true);
  assert.equal(bySkill.speaking.met, true);
});

test('skillGap throws when a skill score is missing', () => {
  assert.throws(() => skillGap({ listening: 8 }, 9), /Missing score/);
});

test('weakestSkills sorts weakest first', () => {
  const ranked = weakestSkills({ listening: 8, reading: 9, writing: 6, speaking: 10 });
  assert.equal(ranked[0].skill, 'writing');
  assert.equal(ranked[ranked.length - 1].skill, 'speaking');
  assert.equal(ranked.length, SKILLS.length);
});

test('studyPlan front-loads the weakest skill with a gap', () => {
  const plan = studyPlan({
    current: { listening: 8, reading: 9, writing: 6, speaking: 9 },
    target: 9,
    today: '2026-01-01',
    examDate: '2026-01-29', // 4 weeks out
  });
  assert.equal(plan.daysRemaining, 28);
  assert.equal(plan.weeks, 4);
  assert.equal(plan.focusOrder[0], 'writing'); // biggest gap
  assert.equal(plan.schedule[0].focus, 'writing');
  assert.ok(Array.isArray(plan.schedule[0].taskTypes));
});

test('studyPlan clamps a past exam date to zero days', () => {
  const plan = studyPlan({
    current: { listening: 9, reading: 9, writing: 9, speaking: 9 },
    target: 9,
    today: '2026-02-01',
    examDate: '2026-01-01',
  });
  assert.equal(plan.daysRemaining, 0);
  assert.equal(plan.weeks, 1);
});

test('studyPlan rejects an invalid exam date', () => {
  assert.throws(
    () => studyPlan({ current: { listening: 9, reading: 9, writing: 9, speaking: 9 }, target: 9, examDate: 'not-a-date' }),
    RangeError
  );
});
