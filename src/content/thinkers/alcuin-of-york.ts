import type { Question } from "../types";

export const alcuinOfYorkQuestions: Question[] = [
  {
    "id": 1900000013,
    "topic": "alcuin-of-york",
    "difficulty": "easy",
    "question": "Which contribution best describes Alcuin’s importance in the history of mathematics?",
    "options": [
      "Developing differential calculus",
      "Teaching elementary mathematics and helping transmit scholarly texts",
      "Proving the fundamental theorem of algebra",
      "Introducing logarithmic tables"
    ],
    "correctIndex": 1,
    "explanation": "Alcuin taught arithmetic, geometry and astronomy and participated in the Carolingian renewal of education and manuscript culture.",
    "realWorld": "Educational institutions preserve and transmit mathematical methods between generations.",
    "hint": "Think medieval schools, not modern mathematical inventions.",
    "sources": [
      {
        "title": "Alcuin of York — MacTutor History of Mathematics",
        "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Alcuin/",
        "publisher": "University of St Andrews"
      }
    ],
    "reviewedAt": "2026-12-09"
  },
  {
    "id": 1900000014,
    "topic": "alcuin-of-york",
    "difficulty": "hard",
    "question": "In a modern exercise inspired by medieval arithmetic instruction, three people share 84 coins in the ratio 2:3:7. How many coins does the largest share contain?",
    "options": [
      "28",
      "36",
      "42",
      "49"
    ],
    "correctIndex": 3,
    "explanation": "The ratio has 12 parts, each worth 7 coins. The largest share has 7×7=49 coins. This is an illustrative exercise, not a quotation from Alcuin.",
    "realWorld": "Proportional allocation is useful in dividing resources and solving practical arithmetic problems.",
    "hint": "First determine the value of one ratio part.",
    "sources": [
      {
        "title": "Alcuin of York — MacTutor History of Mathematics",
        "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Alcuin/",
        "publisher": "University of St Andrews"
      }
    ],
    "reviewedAt": "2026-12-09"
  },
  {
    "id": 1900000015,
    "topic": "alcuin-of-york",
    "difficulty": "hard",
    "question": "A boat carries a farmer and at most one of a wolf, goat or cabbage. Without the farmer, the wolf cannot be left with the goat, nor the goat with the cabbage. What is the minimum number of one-way crossings?",
    "options": [
      "7",
      "5",
      "6",
      "9"
    ],
    "correctIndex": 0,
    "explanation": "Take goat across, return alone, take wolf across, return with goat, take cabbage across, return alone, then take goat across. The first and last goat trips are necessary, and transporting the other two separately requires the intervening returns.",
    "realWorld": "River-crossing puzzles model constraint satisfaction and search over discrete states; this is a standard puzzle associated with the Alcuin tradition.",
    "hint": "Track both riverbanks after each crossing.",
    "sources": [
      {
        "title": "Alcuin of York — MacTutor History of Mathematics",
        "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Alcuin/",
        "publisher": "University of St Andrews"
      }
    ],
    "reviewedAt": "2026-12-09"
  }
];
