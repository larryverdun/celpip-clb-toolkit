# celpip-clb-toolkit

Zero-dependency JavaScript utilities for people preparing for the **CELPIP-General**
test — the English exam many newcomers take on the path to Canadian permanent
residency and citizenship.

It maps CELPIP levels to **Canadian Language Benchmarks (CLB)**, analyzes the gap
between your current and target scores per skill, and generates a simple,
weakest-skill-first study plan up to your exam date.

> ⚠️ **Study aid, not official guidance.** This project is not affiliated with
> Paragon Testing, CELPIP, or IRCC and does not provide immigration advice.
> Always confirm against your official CELPIP score report and the current
> [IRCC criteria](https://www.canada.ca/en/immigration-refugees-citizenship.html).
> The CELPIP-General level ↔ CLB mapping used here follows the publicly published
> correspondence (each CELPIP level equals the same CLB level).

## Why this exists

CELPIP prep is expensive and the CELPIP → CLB → eligibility picture confuses a lot
of first-time test-takers. These are the small, boring building blocks I kept
re-writing while working on prep tooling, pulled out into one dependency-free
package so anyone can drop them into a study app, a spreadsheet script, or a bot.

## Install

```bash
npm install celpip-clb-toolkit
```

Requires Node 18+. ES modules only.

## Usage

```js
import { celpipToCLB, clbDescriptor, skillGap, studyPlan } from 'celpip-clb-toolkit';

celpipToCLB(9);        // 9
celpipToCLB('M');      // 0  (minimal proficiency, below the benchmark)

clbDescriptor(9);
// {
//   clb: 9,
//   stage: 'III',
//   stageName: 'Advanced proficiency',
//   description: 'Uses language fluently and accurately across a wide range of demanding tasks.'
// }

skillGap({ listening: 8, reading: 9, writing: 7, speaking: 8 }, 9);
// [
//   { skill: 'listening', current: 8, target: 9, gap: 1, met: false },
//   { skill: 'reading',   current: 9, target: 9, gap: 0, met: true  },
//   ...
// ]

studyPlan({
  current: { listening: 8, reading: 9, writing: 7, speaking: 8 },
  target: 9,
  examDate: '2026-09-01',
});
// { daysRemaining, weeks, focusOrder: ['writing', ...], schedule: [ { week, focus, taskTypes } ] }
```

See [`examples/basic.js`](examples/basic.js) for a runnable walkthrough.

## API

| Function | Description |
| --- | --- |
| `celpipToCLB(level)` | CELPIP-General level (`0`–`12` or `"M"`) → CLB level (`0`–`12`). |
| `normalizeLevel(level)` | Validate/normalize a level; throws `RangeError` if out of range. |
| `clbDescriptor(clb)` | CLB level → `{ clb, stage, stageName, description }`. |
| `skillGap(current, target)` | Per-skill gap between current scores and a target level. |
| `weakestSkills(current)` | Current scores ranked weakest-first. |
| `studyPlan(opts)` | Weakest-first weekly study plan up to `examDate`. |
| `SKILLS`, `TASK_TYPES` | Reference data: the four skills and the eight CELPIP task types. |

All functions are pure and side-effect free.

## Data sources

- CELPIP-General level descriptors and task types — [CELPIP (Paragon Testing)](https://www.celpip.ca/).
- Canadian Language Benchmarks stages and can-do statements — [Centre for Canadian Language Benchmarks](https://www.language.ca/).

## Test

```bash
npm test   # node --test, no dependencies
```

## Contributing

Issues and PRs welcome — especially corrections to any descriptor or task-type
label against the current official sources. Please cite the source in your PR.

## License

[MIT](LICENSE) © 2026 Larry Verdun
