/**
 * DATA.JS - Adjectives Drop Zone
 * =================================
 * 8 adjectives × 3 sentence variations each.
 * Mỗi lần chơi/replay, mỗi câu random pick 1 trong 3 sentences → variety.
 *
 * Schema:
 *   correct:     string — adjective đúng
 *   meaning:     string — English definition
 *   sentences:   string[] — 3 câu có blank (_____) đều có cùng đáp án
 *   wrongs:      string[] — 3 đáp án nhiễu (lấy từ các adjective khác trong pool)
 *
 * Nếu chỉ muốn dùng 1 sentence (không random), thay `sentences: [...]`
 * bằng `sentence: "..."` — DataAdapter tự detect và xử lý.
 */

const QUESTIONS = [
  {
    correct: "offensive",
    meaning: "rude; saying mean things that hurt others",
    sentences: [
      "He says bad words to people. He is _____.",
      "He says bad words to his uncle. He is _____.",
      "His words hurt people in class. That is _____."
    ],
    wrongs: ["less confident", "glamorous", "essential"]
  },
  {
    correct: "less confident",
    meaning: "shy; not sure of yourself",
    sentences: [
      "She is afraid to speak in class. She feels _____.",
      "She does not answer in class. She feels _____.",
      "When she speaks in class, she feels _____."
    ],
    wrongs: ["offensive", "glamorous", "slim"]
  },
  {
    correct: "paper-thin",
    meaning: "extremely thin, like a sheet of paper",
    sentences: [
      "He is very very thin. He looks _____.",
      "He eats very little every day. He looks _____.",
      "After the long illness, he looks _____."
    ],
    wrongs: ["glamorous", "essential", "impossible"]
  },
  {
    correct: "glamorous",
    meaning: "very beautiful and attractive, often stylish",
    sentences: [
      "She wears a long dress at a party. She looks _____.",
      "She walks on the red carpet at night. She looks _____.",
      "At the big party, everyone thinks she is _____."
    ],
    wrongs: ["offensive", "paper-thin", "harmful"]
  },
  {
    correct: "slim",
    meaning: "thin in a healthy way, especially from exercise",
    sentences: [
      "He eats little and runs every day. He is _____.",
      "He runs every day and eats healthy food. He is _____.",
      "With daily exercise, his body stays _____."
    ],
    wrongs: ["harmful", "impossible", "less confident"]
  },
  {
    correct: "harmful",
    meaning: "causing damage or hurting health",
    sentences: [
      "Smoking can make your body sick. It is _____.",
      "Too much junk food is bad for health. It is _____.",
      "Eating too much sugar is _____ for teeth."
    ],
    wrongs: ["essential", "glamorous", "slim"]
  },
  {
    correct: "impossible",
    meaning: "cannot happen; not possible",
    sentences: [
      "He has no wings but wants to fly. It is _____.",
      "He wants to live on the sun. It is _____.",
      "For a human, flying without wings is _____."
    ],
    wrongs: ["essential", "paper-thin", "less confident"]
  },
  {
    correct: "essential",
    meaning: "absolutely necessary; very important",
    sentences: [
      "Water is needed for all people. It is _____.",
      "Food and water are needed every day. They are _____.",
      "For good health, clean water is _____."
    ],
    wrongs: ["harmful", "impossible", "offensive"]
  }
];
