// Run with: node examples/basic.js
import {
  celpipToCLB,
  clbDescriptor,
  skillGap,
  studyPlan,
} from '../src/index.js';

// 1. Map a CELPIP-General level to a Canadian Language Benchmark level.
console.log('CELPIP level 9 = CLB', celpipToCLB(9));
console.log(clbDescriptor(celpipToCLB(9)).description);

// 2. See how far you are from an all-round CLB 9 (a common PR threshold target).
const myScores = { listening: 8, reading: 9, writing: 7, speaking: 8 };
console.log('\nGap to CLB 9:');
for (const g of skillGap(myScores, 9)) {
  console.log(`  ${g.skill.padEnd(10)} CLB ${g.current} -> ${g.target}  ${g.met ? 'met' : `need +${g.gap}`}`);
}

// 3. Generate a study plan up to exam day, weakest skill first.
const plan = studyPlan({
  current: myScores,
  target: 9,
  examDate: '2026-09-01',
});
console.log(`\n${plan.daysRemaining} days to go — ${plan.weeks}-week plan, focus order: ${plan.focusOrder.join(' > ')}`);
for (const wk of plan.schedule.slice(0, 4)) {
  console.log(`  Week ${wk.week}: focus ${wk.focus} (${wk.sessions} sessions)`);
}
