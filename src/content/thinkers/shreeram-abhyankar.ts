import type { Question } from "../types";

export const shreeramAbhyankarQuestions: Question[] = [
  {
    "id": 1900000004,
    "topic": "shreeram-abhyankar",
    "difficulty": "easy",
    "question": "Which problem was central to Abhyankar’s work on algebraic surfaces?",
    "options": [
      "Resolving singularities in positive characteristic",
      "Computing planetary ephemerides",
      "Estimating population mortality tables",
      "Classifying finite-dimensional real normed spaces"
    ],
    "correctIndex": 0,
    "explanation": "He advanced the theory of singular algebraic surfaces over fields of positive characteristic, building on questions developed by Oscar Zariski.",
    "realWorld": "Resolution helps mathematicians replace singular varieties with better-behaved geometric models.",
    "hint": "Look for the interaction between polynomial equations and singular geometry.",
    "sources": [
      {
        "title": "Shreeram Shankar Abhyankar — MacTutor History of Mathematics",
        "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Abhyankar/",
        "publisher": "University of St Andrews"
      }
    ],
    "reviewedAt": "2026-12-09"
  },
  {
    "id": 1900000005,
    "topic": "shreeram-abhyankar",
    "difficulty": "hard",
    "question": "For the plane curve F(x,y) = y² − x³ over the real numbers, what makes the origin singular?",
    "options": [
      "F is nonzero at the origin",
      "The curve has no real points nearby",
      "Both partial derivatives vanish there",
      "The x-coordinate is not differentiable as a function"
    ],
    "correctIndex": 2,
    "explanation": "F(0,0)=0 and the gradient is (−3x²,2y), which vanishes at (0,0). This gives a cusp in the plane curve.",
    "realWorld": "Singularity tests matter in implicit curve modeling and computational algebraic geometry.",
    "hint": "Compute the gradient of the defining polynomial.",
    "sources": [
      {
        "title": "Shreeram Shankar Abhyankar — MacTutor History of Mathematics",
        "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Abhyankar/",
        "publisher": "University of St Andrews"
      }
    ],
    "reviewedAt": "2026-12-09"
  },
  {
    "id": 1900000006,
    "topic": "shreeram-abhyankar",
    "difficulty": "hard",
    "question": "In the blow-up chart y = ux for the cusp y² = x³, what is the strict transform equation after removing the exceptional factor?",
    "options": [
      "u² = x²",
      "u² = x",
      "u = x³",
      "x²u = 1"
    ],
    "correctIndex": 1,
    "explanation": "Substitution gives x²u²=x³, or x²(u²−x)=0. The strict transform is u²=x, a smooth curve in the chart.",
    "realWorld": "Blow-ups turn difficult local geometric structures into more tractable equations; this is a modern illustrative calculation.",
    "hint": "Factor the substituted equation and remove the exceptional factor x².",
    "sources": [
      {
        "title": "Shreeram Shankar Abhyankar — MacTutor History of Mathematics",
        "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Abhyankar/",
        "publisher": "University of St Andrews"
      }
    ],
    "reviewedAt": "2026-12-09"
  }
];
