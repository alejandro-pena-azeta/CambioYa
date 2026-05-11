import { Calculator } from "lucide-react";
import type { FormEvent } from "react";
import { SearchableCurrencySelect, type CurrencyOption } from "@/features/currency";
import type { ConversionResult } from "@/features/quote/types";

interface ConversionFormProps {
  amount: string;
  fromCurrency: string;
  toCurrency: string;
  currencyOptions: CurrencyOption[];
  isCurrencyOptionsLoading: boolean;
  isCurrencyOptionsError: boolean;
  result: ConversionResult | null;
  isConverting: boolean;
  isSaving: boolean;
  convertError: boolean;
  saveError: boolean;
  onAmountChange: (value: string) => void;
  onFromCurrencyChange: (value: string) => void;
  onToCurrencyChange: (value: string) => void;
  onConvert: () => void;
}

const moneyFormatter = new Intl.NumberFormat("es-PY", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 6,
});

export function ConversionForm({
  amount,
  fromCurrency,
  toCurrency,
  currencyOptions,
  isCurrencyOptionsLoading,
  isCurrencyOptionsError,
  result,
  isConverting,
  isSaving,
  convertError,
  saveError,
  onAmountChange,
  onFromCurrencyChange,
  onToCurrencyChange,
  onConvert,
}: ConversionFormProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onConvert();
  }

  return (
    <section className="rounded-md border border-zinc-200 bg-white">
      <div className="border-b border-zinc-200 px-4 py-3">
        <h2 className="text-base font-semibold text-zinc-950">Conversion</h2>
      </div>

      <form className="space-y-4 p-4" onSubmit={handleSubmit}>
        <div className="grid gap-4 sm:grid-cols-3">
          <label className="space-y-1">
            <span className="text-sm font-medium text-zinc-700">Monto</span>
            <input
              type="number"
              min="0"
              step="0.01"
              value={amount}
              onChange={(event) => onAmountChange(event.target.value)}
              className="h-10 w-full rounded-md border border-zinc-300 px-3 text-sm outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
              required
            />
          </label>

          <SearchableCurrencySelect
            label="Desde"
            value={fromCurrency}
            options={currencyOptions}
            disabled={isCurrencyOptionsLoading || isCurrencyOptionsError}
            isLoading={isCurrencyOptionsLoading}
            isError={isCurrencyOptionsError}
            placeholder="Cargando monedas"
            searchPlaceholder="Filtrar moneda origen"
            onChange={onFromCurrencyChange}
          />

          <SearchableCurrencySelect
            label="Hacia"
            value={toCurrency}
            options={currencyOptions}
            disabled={isCurrencyOptionsLoading || isCurrencyOptionsError}
            isLoading={isCurrencyOptionsLoading}
            isError={isCurrencyOptionsError}
            placeholder="Cargando monedas"
            searchPlaceholder="Filtrar moneda destino"
            onChange={onToCurrencyChange}
          />
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            disabled={isConverting}
            className="inline-flex h-10 items-center gap-2 rounded-md bg-emerald-700 px-4 text-sm font-medium text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:bg-zinc-400"
          >
            <Calculator className="h-4 w-4" aria-hidden="true" />
            {isConverting ? "Convirtiendo" : "Convertir"}
          </button>
        </div>
      </form>

      <div className="border-t border-zinc-200 px-4 py-4">
        {result ? (
          <div className="grid gap-3 text-sm sm:grid-cols-3">
            <div>
              <p className="text-zinc-500">Resultado</p>
              <p className="text-lg font-semibold text-zinc-950">
                {moneyFormatter.format(result.convertedAmount)} {result.toCurrency}
              </p>
            </div>
            <div>
              <p className="text-zinc-500">Tasa</p>
              <p className="font-medium text-zinc-950">{moneyFormatter.format(result.rate)}</p>
            </div>
            <div>
              <p className="text-zinc-500">Par</p>
              <p className="font-medium text-zinc-950">
                {result.fromCurrency} / {result.toCurrency}
              </p>
            </div>
          </div>
        ) : (
          <p className="text-sm text-zinc-500">Sin conversion calculada</p>
        )}

        {convertError ? (
          <p className="mt-3 text-sm text-red-700">No se pudo calcular la conversion</p>
        ) : null}
        {saveError ? (
          <p className="mt-3 text-sm text-red-700">No se pudo guardar la cotizacion</p>
        ) : null}
      </div>
    </section>
  );
}
