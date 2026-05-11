import { useQuery } from "@tanstack/react-query";
import { config } from "@/config/env";
import { http } from "@/lib/axios";
import type { CurrencyOption } from "@/features/currency/types";

const currencyQueryKeys = {
  options: ["currency-options"] as const,
};

async function fetchCurrencyOptions() {
  const response = await http.get<CurrencyOption[]>(config.endpoints.currencyOptions);
  return response.data;
}

export function useCurrencyOptions() {
  return useQuery({
    queryKey: currencyQueryKeys.options,
    queryFn: fetchCurrencyOptions,
    staleTime: 60 * 60_000,
    gcTime: 24 * 60 * 60_000,
    refetchOnWindowFocus: false,
  });
}
