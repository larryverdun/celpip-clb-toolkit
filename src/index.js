// celpip-clb-toolkit
// Zero-dependency helpers for CELPIP-General test-takers.
//
// This library is a study aid. It is not affiliated with Paragon Testing,
// CELPIP, or IRCC, and it does not provide immigration advice. Always confirm
// against your official score report and the current IRCC criteria.

import {
  SKILLS,
  CELPIP_LEVELS,
  CLB_STAGES,
  CLB_DESCRIPTORS,
  TASK_TYPES,
} from './data.js';

export { SKILLS, TASK_TYPES };

/**
 * Normalize a CELPIP level (number 0-12, numeric string, or "M") to a value we
 * can work with. Throws on anything outside the reported scale.
 * @param {number|string} level
 * @returns {number|'M'}
 */
export function normalizeLevel(level) {
  if (typeof level === 'string' && level.trim().toUpperCase() === 'M') return 'M';
  const n = Number(level);
  if (Number.isInteger(n) && n >= 0 && n <= 12) return n;
  throw new RangeError(
    `Invalid CELPIP level: ${JSON.stringify(level)}. Expected 0-12 or "M".`
  );
}

/**
 * Map a CELPIP-General level to its Canadian Language Benchmark (CLB) level.
 * CELPIP levels correspond 1:1 to CLB levels; "M" (minimal) maps to CLB 0.
 * @param {number|string} level
 * @returns {number} CLB level 0-12
 */
export function celpipToCLB(level) {
  const l = normalizeLevel(level);
  return l === 'M' ? 0 : l;
}

/**
 * Describe a CLB level: its number, stage, and a plain-language summary.
 * @param {number} clb 0-12
 * @returns {{ clb: number, stage: string|null, stageName: string, description: string }}
 */
export function clbDescriptor(clb) {
  if (!Number.isInteger(clb) || clb < 0 || clb > 12) {
    throw new RangeError(`Invalid CLB level: ${clb}. Expected 0-12.`);
  }
  const stage = CLB_STAGES.find((s) => clb >= s.min && clb <= s.max) ?? null;
  return {
    clb,
    stage: stage ? stage.roman : null,
    stageName: stage ? stage.name : 'Below Stage I',
    description: CLB_DESCRIPTORS[clb],
  };
}

/**
 * Compare a set of current CELPIP levels against a single target level and
 * return the per-skill gap. Handy for "what do I still need to reach CLB 9?".
 *
 * @param {Object} current e.g. { listening: 8, reading: 9, writing: 7, speaking: 8 }
 * @param {number|string} target target CELPIP level (applied to every skill)
 * @returns {Array<{ skill: string, current: number, target: number, gap: number, met: boolean }>}
 */
export function skillGap(current, target) {
  const targetClb = celpipToCLB(target);
  return SKILLS.map((skill) => {
    if (!(skill in current)) {
      throw new Error(`Missing score for skill "${skill}".`);
    }
    const currentClb = celpipToCLB(current[skill]);
    const gap = targetClb - currentClb;
    return {
      skill,
      current: currentClb,
      target: targetClb,
      gap: Math.max(0, gap),
      met: currentClb >= targetClb,
    };
  });
}

/**
 * Rank a set of current levels weakest-first. Ties keep the reported skill order.
 * @param {Object} current
 * @returns {Array<{ skill: string, clb: number }>}
 */
export function weakestSkills(current) {
  return SKILLS.map((skill) => ({ skill, clb: celpipToCLB(current[skill]) }))
    .sort((a, b) => a.clb - b.clb);
}

/**
 * Generate a simple, evenly-paced study plan between now and the exam date,
 * front-loading the weakest skills. Pure function — no I/O, no dependencies.
 *
 * @param {Object} opts
 * @param {Object} opts.current current CELPIP levels per skill
 * @param {number|string} opts.target target CELPIP level
 * @param {string|Date} opts.examDate ISO date string or Date for the exam
 * @param {string|Date} [opts.today] defaults to the current date
 * @param {number} [opts.sessionsPerWeek=5] study sessions available per week
 * @returns {{ daysRemaining: number, weeks: number, focusOrder: string[], schedule: Array<{ week: number, focus: string, taskTypes: string[] }> }}
 */
export function studyPlan({ current, target, examDate, today, sessionsPerWeek = 5 }) {
  const start = today ? new Date(today) : new Date();
  const exam = new Date(examDate);
  if (Number.isNaN(exam.getTime())) {
    throw new RangeError(`Invalid examDate: ${JSON.stringify(examDate)}`);
  }
  const msPerDay = 24 * 60 * 60 * 1000;
  const daysRemaining = Math.max(0, Math.ceil((exam - start) / msPerDay));
  const weeks = Math.max(1, Math.ceil(daysRemaining / 7));

  // Focus order: weakest skills that still have a gap come first, then the rest.
  const gaps = skillGap(current, target);
  const needsWork = gaps.filter((g) => !g.met).sort((a, b) => b.gap - a.gap);
  const met = gaps.filter((g) => g.met);
  const focusOrder = [...needsWork, ...met].map((g) => g.skill);

  const schedule = [];
  for (let week = 1; week <= weeks; week++) {
    const focus = focusOrder[(week - 1) % focusOrder.length];
    schedule.push({
      week,
      focus,
      sessions: sessionsPerWeek,
      taskTypes: TASK_TYPES[focus],
    });
  }

  return { daysRemaining, weeks, focusOrder, schedule };
}
