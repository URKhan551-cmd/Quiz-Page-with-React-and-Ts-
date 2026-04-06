import { QueryClient } from "@tanstack/react-query";
import { getQuestions } from "./API/getQuestions";
export async function preFetchData() {
    const queryClient = new QueryClient();

    await queryClient.prefetchQuery({
        queryKey: ["questions"],
        queryFn: getQuestions,
    });
    return queryClient;
}