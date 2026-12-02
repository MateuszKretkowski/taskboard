import { QueryClient } from "@tanstack/react-query";
import { ApiError } from "./api/client";

const maxRetries = 2;

function shouldRetry(failureCount: number, error: Error): boolean {
    if (error instanceof ApiError && error.status < 500) {
        return false;
    }
    return failureCount < maxRetries;
}

export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 30_000,
            retry: shouldRetry,
        },
    },
});