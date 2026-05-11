import { useQuery } from "@tanstack/react-query";
import { config } from "@/config/env";
import { http } from "@/lib/axios";
import type {
  ExchangeRateTableApiResponse,
  ExchangeRateTableResponse,
} from "@/features/rate/types";

export const rateQueryKeys = {
  all: ["rates"] as const,
  byBase: (baseCurrency: string) => ["rates", baseCurrency] as const,
};

async function fetchCurrencyRates(baseCurrency: string) {
  const response = await http.get<ExchangeRateTableApiResponse>(config.endpoints.rates, {
    params: { baseCurrency },
  });
  return {
    result: response.data.result,
    documentation: response.data.documentation,
    termsOfUse: response.data.terms_of_use,
    timeLastUpdateUnix: response.data.time_last_update_unix,
    timeLastUpdateUtc: response.data.time_last_update_utc,
    timeNextUpdateUnix: response.data.time_next_update_unix,
    timeNextUpdateUtc: response.data.time_next_update_utc,
    baseCode: response.data.base_code,
    conversionRates: response.data.conversion_rates,
  } satisfies ExchangeRateTableResponse;
}

export function useCurrencyRates(baseCurrency: string) {
  return useQuery({
    queryKey: rateQueryKeys.byBase(baseCurrency),
    queryFn: () => fetchCurrencyRates(baseCurrency),
    staleTime: 30_000,
    gcTime: 5 * 60_000,
    refetchInterval: 10 * 60_000,
    refetchIntervalInBackground: true,
    refetchOnWindowFocus: false,
  });
}
