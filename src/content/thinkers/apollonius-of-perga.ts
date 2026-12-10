import type { Question } from "../types";

export const apolloniusOfPergaQuestions: Question[] = [
  {
    "id": 1900000016,
    "topic": "apollonius-of-perga",
    "difficulty": "easy",
    "question": "Which work is Apollonius of Perga particularly known for?",
    "options": [
      "Elements of algebraic topology",
      "A treatise on prime number distributions",
      "Conics, a systematic study of conic sections",
      "A handbook of logarithmic tables"
    ],
    "correctIndex": 2,
    "explanation": "Apollonius developed conic geometry in Conics; his work is central to the historical study of parabolas, ellipses and hyperbolas.",
    "realWorld": "Conic curves describe orbits, reflectors and many geometric design problems.",
    "hint": "Think sections of a cone.",
    "sources": [
      {
        "title": "Apollonius of Perga — MacTutor History of Mathematics",
        "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Apollonius/",
        "publisher": "University of St Andrews"
      }
    ],
    "reviewedAt": "2026-12-09"
  },
  {
    "id": 1900000017,
    "topic": "apollonius-of-perga",
    "difficulty": "hard",
    "question": "An ellipse has semimajor axis 5 and semiminor axis 3. What is its eccentricity?",
    "options": [
      "3/5",
      "4/5",
      "5/4",
      "1/2"
    ],
    "correctIndex": 1,
    "explanation": "The focal distance satisfies c²=a²−b²=25−9=16, so c=4 and eccentricity e=c/a=4/5.",
    "realWorld": "Eccentricity measures departure from a circle and is used to characterize elliptical orbits.",
    "hint": "Calculate the distance from the center to a focus.",
    "sources": [
      {
        "title": "Apollonius of Perga — MacTutor History of Mathematics",
        "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Apollonius/",
        "publisher": "University of St Andrews"
      }
    ],
    "reviewedAt": "2026-12-09"
  },
  {
    "id": 1900000018,
    "topic": "apollonius-of-perga",
    "difficulty": "hard",
    "question": "A parabola has focus (2,0) and directrix x=−2. Which equation describes it?",
    "options": [
      "y²=8x",
      "x²=8y",
      "y²=4x",
      "y²=8(x−2)"
    ],
    "correctIndex": 0,
    "explanation": "Equidistance gives (x−2)²+y²=(x+2)², hence y²=8x. The focus-directrix form uses modern coordinates to express conic geometry.",
    "realWorld": "Parabolic reflectors exploit geometric properties of the parabola.",
    "hint": "Set squared distance to the focus equal to squared distance to the directrix.",
    "sources": [
      {
        "title": "Apollonius of Perga — MacTutor History of Mathematics",
        "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Apollonius/",
        "publisher": "University of St Andrews"
      }
    ],
    "reviewedAt": "2026-12-09"
  }
];
