import {useQuery} from "@tanstack/react-query";
import type { Question } from "./Questions";
// import api response
import { shuffleArray } from "./ShuffleArray";
import { getQuestions } from "../API/getQuestions";

export const useQuestions = () => {
    return useQuery<Question[]>({
        queryKey: ["questions"],
        queryFn: async () => {
            const data = await getQuestions();
            return shuffleArray(data.map((q) => ({
                ...q,
                option: shuffleArray(q.options),
            }))
            );
        },
        staleTime: 1000 * 60 * 5,
    });
};