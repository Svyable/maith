import type { Question } from "../types";

const sources = [{
  title: "Asger Hartvig Aaboe — MacTutor History of Mathematics",
  url: "https://mathshistory.st-andrews.ac.uk/Biographies/Aaboe/",
  publisher: "University of St Andrews",
}];

export const asgerAaboeQuestions: Question[] = [
  {
    id: 1900000001,
    topic: "asger-aaboe",
    difficulty: "easy",
    question: "What evidence was central to Asger Aaboe's research on ancient Babylonian astronomy?",
    options: ["Cuneiform tablets recording astronomical calculations", "Medieval printed star atlases", "Early modern telescopic photographs", "Renaissance mechanical clocks"],
    correctIndex: 0,
    explanation: "Aaboe analyzed numerical records preserved on clay tablets to reconstruct methods of mathematical astronomy.",
    realWorld: "Historians of computation use numerical records to infer how earlier cultures predicted recurring events.",
    hint: "Think of written numerical records from ancient Mesopotamia.",
    sources, reviewedAt: "2026-12-09",
  },
  {
    id: 1900000002,
    topic: "asger-aaboe",
    difficulty: "hard",
    question: "Aaboe studied ancient tables of regular numbers. In base 60, which fraction has a terminating expansion?",
    options: ["1/7", "1/11", "1/8", "1/13"],
    correctIndex: 2,
    explanation: "A denominator divides a power of 60 only if its prime factors belong to {2, 3, 5}. Since 8 = 2³, 1/8 = 7/60 + 30/3600.",
    realWorld: "Finite positional representations matter when reconstructing ancient reciprocal tables and understanding modern numerical precision.",
    hint: "Factor the base 60 and each denominator into primes.",
    sources, reviewedAt: "2026-12-09",
  },
  {
    id: 1900000003,
    topic: "asger-aaboe",
    difficulty: "hard",
    question: "A historical astronomical table models a recurring event every 20 days and another every 28 days. Starting together, after how many days do they next coincide in this simplified model?",
    options: ["48", "140", "560", "112"],
    correctIndex: 1,
    explanation: "The least common multiple of 20 = 2² × 5 and 28 = 2² × 7 is 2² × 5 × 7 = 140. This is a constructed example of period-relation reasoning, not a claim about a particular historical tablet.",
    realWorld: "Period alignment is useful in calendar construction, scheduling and the study of historical astronomical models.",
    hint: "Find the smallest positive common multiple, not the product.",
    sources, reviewedAt: "2026-12-09",
  },
];
