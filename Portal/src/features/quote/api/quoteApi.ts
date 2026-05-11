import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { config } from "@/config/env";
import { http } from "@/lib/axios";
import type {
  ConversionRequest,
  ConversionResult,
  SavedQuote,
  SaveQuoteRequest,
} from "@/features/quote/types";

export const quoteQueryKeys = {
  latest: ["quotes", "latest"] as const,
};

async function convertCurrency(payload: ConversionRequest) {
  const response = await http.post<ConversionResult>(config.endpoints.convert, payload);
  return response.data;
}

async function saveQuote(payload: SaveQuoteRequest) {
  const response = await http.post<SavedQuote>(config.endpoints.saveQuote, payload);
  return response.data;
}

async function fetchLatestQuotes() {
  const response = await http.get<SavedQuote[]>(config.endpoints.latestQuotes, {
    params: { limit: 10 },
  });
  return response.data;
}

export function useConvertCurrency() {
  return useMutation({
    mutationFn: convertCurrency,
  });
}

export function useSaveQuote() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: saveQuote,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: quoteQueryKeys.latest });
    },
  });
}

export function useLatestQuotes() {
  return useQuery({
    queryKey: quoteQueryKeys.latest,
    queryFn: fetchLatestQuotes,
    staleTime: 15_000,
    gcTime: 5 * 60_000,
    refetchOnWindowFocus: false,
  });
}
