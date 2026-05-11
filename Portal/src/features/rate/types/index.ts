export interface ExchangeRateTableResponse {
  result: string;
  documentation: string;
  termsOfUse: string;
  timeLastUpdateUnix: number;
  timeLastUpdateUtc: string;
  timeNextUpdateUnix: number;
  timeNextUpdateUtc: string;
  baseCode: string;
  conversionRates: Record<string, number>;
}

export interface ExchangeRateTableApiResponse {
  result: string;
  documentation: string;
  terms_of_use: string;
  time_last_update_unix: number;
  time_last_update_utc: string;
  time_next_update_unix: number;
  time_next_update_utc: string;
  base_code: string;
  conversion_rates: Record<string, number>;
}
