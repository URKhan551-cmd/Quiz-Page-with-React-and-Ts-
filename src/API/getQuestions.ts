import axios from "axios";
import type { Question } from "../Utils/Questions";
import { shuffleArray } from "../Utils/ShuffleArray";

const api = axios.create({
    baseURL: "https://opentdb.com/api.php?amount=10&category=19&type=multiple",
})

export const getQuestions = async (): Promise<Question[]> => { 
    const { data } = await api.get("/", {
        params: {
            amount: 10,
            category: 19,
            type: "multiple"
        }
    });
   
    // ✅ OpenTDB doesn't give you "options" — you have to build it yourself
    return data.results.map((q: Question) => ({
        id: q.question,
        question: q.question,
        options: shuffleArray([...q.incorrect_answers, q.correct_answer]), // ✅ build options here
        correctAnswer: q.correct_answer,
        difficulty: q.difficulty,
    }));
}
