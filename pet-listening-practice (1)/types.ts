export interface Part2Question {
  id: number;
  intro: string;
  question: string;
  options: {
    key: string;
    text: string;
  }[];
  correctAnswer: string;
}

export interface Part3Answer {
  id: number;
  correctAnswers: string[]; // Array to handle alternatives like "7" and "seven"
}

export type UserAnswers = Record<string, string>;
