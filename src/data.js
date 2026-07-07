// Reference data for the CELPIP-General test and the Canadian Language
// Benchmarks (CLB). All values are drawn from the public descriptors published
// by Paragon Testing / CELPIP and the Centre for Canadian Language Benchmarks.
//
// This is a study aid, not official immigration guidance. Always confirm your
// results against your official CELPIP score report and IRCC:
//   https://www.celpip.ca/  |  https://www.canada.ca/en/immigration-refugees-citizenship.html

// The four CELPIP-General skills, in the order they appear on a score report.
export const SKILLS = ['listening', 'reading', 'writing', 'speaking'];

// A CELPIP-General "level" is reported per skill as one of: M, 0-3, or 4-12.
// By design each numeric CELPIP level corresponds to the same CLB level, so the
// mapping to CLB is 1:1 for levels 0-12. "M" denotes minimal proficiency that
// cannot be placed on the benchmark and is treated as below CLB 1 here.
export const CELPIP_LEVELS = ['M', 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

// CLB is grouped into three stages. Stage boundaries are fixed by the CLB.
export const CLB_STAGES = [
  { min: 1, max: 4, roman: 'I', name: 'Basic proficiency' },
  { min: 5, max: 8, roman: 'II', name: 'Intermediate proficiency' },
  { min: 9, max: 12, roman: 'III', name: 'Advanced proficiency' },
];

// Short, plain-language descriptor for each CLB level (0-12). These summarize
// the official CLB "can-do" statements at a glance; they are not a substitute
// for the full benchmark documents.
export const CLB_DESCRIPTORS = {
  0: 'Below the benchmark — communication is not yet measurable on the CLB scale.',
  1: 'Understands and uses a few isolated words and memorized phrases.',
  2: 'Handles very simple, predictable everyday exchanges with support.',
  3: 'Manages short, routine exchanges on familiar personal topics.',
  4: 'Communicates basic needs in simple, familiar situations with some effort.',
  5: 'Handles everyday tasks and short conversations on familiar topics.',
  6: 'Communicates comfortably in routine work and social situations.',
  7: 'Handles most familiar and some unfamiliar situations with growing fluency.',
  8: 'Communicates effectively on concrete and some abstract topics.',
  9: 'Uses language fluently and accurately across a wide range of demanding tasks.',
  10: 'Communicates with ease, precision, and nuance in complex situations.',
  11: 'Near-native control across virtually all social, academic, and work contexts.',
  12: 'Highly refined, native-like command in the most demanding contexts.',
};

// The eight CELPIP-General task types, grouped by skill. Useful for building
// practice checklists and study plans.
export const TASK_TYPES = {
  listening: [
    'Listening to Problem Solving',
    'Listening to a Daily Life Conversation',
    'Listening for Information',
    'Listening to a News Item',
    'Listening to a Discussion',
    'Listening to Viewpoints',
  ],
  reading: [
    'Reading Correspondence',
    'Reading to Apply a Diagram',
    'Reading for Information',
    'Reading for Viewpoints',
  ],
  writing: [
    'Writing an Email',
    'Responding to Survey Questions',
  ],
  speaking: [
    'Giving Advice',
    'Talking about a Personal Experience',
    'Describing a Scene',
    'Making Predictions',
    'Comparing and Persuading',
    'Dealing with a Difficult Situation',
    'Expressing Opinions',
    'Describing an Unusual Situation',
  ],
};
