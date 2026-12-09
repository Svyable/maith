import type { Question } from "../types";

export const larsAhlforsQuestions: Question[] = [
  {
    "id": 1900000007,
    "topic": "lars-ahlfors",
    "difficulty": "easy",
    "question": "Which mathematical field is most closely associated with Lars Ahlfors?",
    "options": [
      "Enumerative combinatorics",
      "Complex analysis",
      "Actuarial life tables",
      "Integer factorization algorithms"
    ],
    "correctIndex": 1,
    "explanation": "Ahlfors worked on the theory of analytic functions, conformal geometry and related aspects of complex analysis.",
    "realWorld": "Complex analysis underlies contour integration, potential theory and models in two-dimensional physics.",
    "hint": "Think functions of a complex variable.",
    "sources": [
      {
        "title": "Lars Ahlfors — MacTutor History of Mathematics",
        "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Ahlfors/",
        "publisher": "University of St Andrews"
      }
    ],
    "reviewedAt": "2026-12-09"
  },
  {
    "id": 1900000008,
    "topic": "lars-ahlfors",
    "difficulty": "hard",
    "question": "Where is the analytic map f(z) = z² locally conformal in the complex plane?",
    "options": [
      "Only on the real axis",
      "Only at z = 0",
      "At every point except z = 0",
      "At every point including z = 0"
    ],
    "correctIndex": 2,
    "explanation": "An analytic map with nonzero complex derivative is locally conformal. Here f′(z)=2z, which vanishes only at zero.",
    "realWorld": "Conformal transformations simplify planar boundary-value problems and geometric mappings.",
    "hint": "Local angle preservation requires a nonzero derivative.",
    "sources": [
      {
        "title": "Lars Ahlfors — MacTutor History of Mathematics",
        "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Ahlfors/",
        "publisher": "University of St Andrews"
      }
    ],
    "reviewedAt": "2026-12-09"
  },
  {
    "id": 1900000009,
    "topic": "lars-ahlfors",
    "difficulty": "hard",
    "question": "For the conformal map f(z)=z², what is the local length scale factor at z=1+i?",
    "options": [
      "2√2",
      "2",
      "√2",
      "4"
    ],
    "correctIndex": 0,
    "explanation": "The derivative is 2z. At 1+i its magnitude is |2+2i|=2√2, the local infinitesimal length scaling.",
    "realWorld": "Local scale factors quantify distortion in mapped coordinates.",
    "hint": "Use the modulus of the complex derivative.",
    "sources": [
      {
        "title": "Lars Ahlfors — MacTutor History of Mathematics",
        "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Ahlfors/",
        "publisher": "University of St Andrews"
      }
    ],
    "reviewedAt": "2026-12-09"
  }
];
