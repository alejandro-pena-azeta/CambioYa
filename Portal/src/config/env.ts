const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:5281/api";

export const config = {
  apiBaseUrl,
  endpoints: {
    rates: "/currency-rates",
    currencyOptions: "/currency-options",
    convert: "/currency-conversions",
    saveQuote: "/quotes",
    latestQuotes: "/quotes/latest",
  },
} as const;
