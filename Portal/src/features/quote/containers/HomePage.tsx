import { useState } from "react";
import { useCurrencyOptions } from "@/features/currency";
import { CurrencyRatesTable, useCurrencyRates } from "@/features/rate";
import { useConvertCurrency, useLatestQuotes, useSaveQuote } from "@/features/quote/api/quoteApi";
import { ConversionForm } from "@/features/quote/components/ConversionForm";
import { LatestQuotesList } from "@/features/quote/components/LatestQuotesList";
import { useQuoteDraftStore } from "@/features/quote/store/useQuoteDraftStore";
import type { ConversionResult } from "@/features/quote/types";

export function HomePage() {
  const [baseCurrency, setBaseCurrency] = useState("PYG");
  const [rateSearch, setRateSearch] = useState("");
  const [ratePageSize, setRatePageSize] = useState(10);
  const [ratePage, setRatePage] = useState(1);
  const ratesQuery = useCurrencyRates(baseCurrency);
  const currencyOptionsQuery = useCurrencyOptions();
  const latestQuotesQuery = useLatestQuotes();
  const convertMutation = useConvertCurrency();
  const saveMutation = useSaveQuote();
  const [conversionResult, setConversionResult] = useState<ConversionResult | null>(null);

  const {
    amount,
    fromCurrency,
    toCurrency,
    setAmount,
    setFromCurrency,
    setToCurrency,
  } = useQuoteDraftStore();

  async function handleConvert() {
    const numericAmount = Number(amount);

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      return;
    }

    const result = await convertMutation.mutateAsync({
      amount: numericAmount,
      fromCurrency,
      toCurrency,
    });

    setConversionResult(result);

    await saveMutation.mutateAsync({
      ...result,
    });
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(480px,1.15fr)]">
      <div className="min-w-0">
        <CurrencyRatesTable
          rates={ratesQuery.data}
          isLoading={ratesQuery.isLoading}
          isError={ratesQuery.isError}
          baseCurrency={baseCurrency}
          currencyOptions={currencyOptionsQuery.data ?? []}
          isCurrencyOptionsLoading={currencyOptionsQuery.isLoading}
          isCurrencyOptionsError={currencyOptionsQuery.isError}
          searchValue={rateSearch}
          pageSize={ratePageSize}
          currentPage={ratePage}
          onBaseCurrencyChange={(value) => {
            setBaseCurrency(value);
            setRatePage(1);
          }}
          onSearchChange={(value) => {
            setRateSearch(value);
            setRatePage(1);
          }}
          onPageSizeChange={(value) => {
            setRatePageSize(value);
            setRatePage(1);
          }}
          onPageChange={setRatePage}
          onRefresh={() => void ratesQuery.refetch()}
        />
      </div>

      <div className="space-y-6">
        <ConversionForm
          amount={amount}
          fromCurrency={fromCurrency}
          toCurrency={toCurrency}
          currencyOptions={currencyOptionsQuery.data ?? []}
          isCurrencyOptionsLoading={currencyOptionsQuery.isLoading}
          isCurrencyOptionsError={currencyOptionsQuery.isError}
          result={conversionResult}
          isConverting={convertMutation.isPending}
          isSaving={saveMutation.isPending}
          convertError={convertMutation.isError}
          saveError={saveMutation.isError}
          onAmountChange={setAmount}
          onFromCurrencyChange={setFromCurrency}
          onToCurrencyChange={setToCurrency}
          onConvert={() => void handleConvert()}
        />

        <LatestQuotesList
          quotes={latestQuotesQuery.data ?? []}
          isLoading={latestQuotesQuery.isLoading}
          isError={latestQuotesQuery.isError}
        />
      </div>
    </div>
  );
}
