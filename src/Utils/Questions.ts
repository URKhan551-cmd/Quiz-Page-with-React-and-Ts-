export type Difficulty = "Easy" | "Medium" | "Hard";

export interface Question  {
    id: string;
    question: string;
    options: string[];
    correctAnswer: string;
    difficulty: Difficulty;
}