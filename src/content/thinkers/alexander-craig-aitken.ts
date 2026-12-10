import type { Question } from "../types";

export const alexanderCraigAitkenQuestions: Question[] = [
  {
    "id": 1900000010,
    "topic": "alexander-craig-aitken",
    "difficulty": "easy",
    "question": "What is the purpose of Aitken’s convergence acceleration technique?",
    "options": [
      "To make every divergent sequence oscillate",
      "To replace arithmetic with random sampling",
      "To estimate a limit faster from successive approximations",
      "To prove that every infinite series converges"
    ],
    "correctIndex": 2,
    "explanation": "Aitken developed methods that accelerate numerical convergence; the delta-squared process extrapolates from consecutive approximations.",
    "realWorld": "Extrapolation can reduce the iterations needed in numerical computations when its assumptions hold.",
    "hint": "Think about obtaining a better approximation without many more iterations.",
    "sources": [
      {
        "title": "Alexander Craig Aitken — MacTutor History of Mathematics",
        "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Aitken/",
        "publisher": "University of St Andrews"
      }
    ],
    "reviewedAt": "2026-12-09"
  },
  {
    "id": 1900000011,
    "topic": "alexander-craig-aitken",
    "difficulty": "hard",
    "question": "Apply Aitken’s Δ² formula x₀ − (x₁−x₀)²/(x₂−2x₁+x₀) to x₀=1, x₁=1.5, x₂=1.75. What estimate results?",
    "options": [
      "1.875",
      "2",
      "1.25",
      "2.25"
    ],
    "correctIndex": 1,
    "explanation": "The first difference is 0.5 and the second difference is −0.25, giving 1−0.25/(−0.25)=2.",
    "realWorld": "This idealized geometric-error sequence shows how extrapolation can recover a limit quickly.",
    "hint": "Compute the second difference before dividing.",
    "sources": [
      {
        "title": "Alexander Craig Aitken — MacTutor History of Mathematics",
        "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Aitken/",
        "publisher": "University of St Andrews"
      }
    ],
    "reviewedAt": "2026-12-09"
  },
  {
    "id": 1900000012,
    "topic": "alexander-craig-aitken",
    "difficulty": "hard",
    "question": "Two independent unbiased observations of a common mean are 2 and 8, with variances 1 and 2. What is the inverse-variance weighted estimate?",
    "options": [
      "4",
      "5",
      "6",
      "10/3"
    ],
    "correctIndex": 0,
    "explanation": "Weights are proportional to 1 and 1/2. The weighted mean is (2+4)/(1+1/2)=4, a simple independent-error instance of generalized least squares.",
    "realWorld": "Precision weighting combines noisy measurements in statistics and sensor fusion.",
    "hint": "Give the more precise observation twice the weight.",
    "sources": [
      {
        "title": "Alexander Craig Aitken — MacTutor History of Mathematics",
        "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Aitken/",
        "publisher": "University of St Andrews"
      }
    ],
    "reviewedAt": "2026-12-09"
  }
];
