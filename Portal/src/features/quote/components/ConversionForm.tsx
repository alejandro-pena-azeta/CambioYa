import { Calculator, Repeat2 } from "lucide-react";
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
    <section className="rounded-md border border-zinc-200 bg-white shadow-sm">
      <div className="border-b border-zinc-200 bg-[#fffaf9] px-5 py-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-zinc-950">Conversión</h2>
            <p className="mt-1 text-sm text-zinc-500">Calcula y guarda la cotización automáticamente.</p>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fff5f5] text-[#ff5a5f]">
            <Repeat2 className="h-5 w-5" aria-hidden="true" />
          </div>
        </div>
      </div>

      <form className="space-y-5 p-5" onSubmit={handleSubmit}>
        <label className="block space-y-2">
          <span className="text-sm font-medium text-zinc-700">Monto</span>
          <input
            type="number"
            min="0"
            step="0.01"
            value={amount}
            onChange={(event) => onAmountChange(event.target.value)}
            className="h-12 w-full rounded-md border border-zinc-300 bg-white px-4 text-base font-medium text-zinc-950 outline-none transition placeholder:text-zinc-400 focus:border-[#ff5a5f] focus:ring-2 focus:ring-[#ffe5e6]"
            required
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:items-end">
          <SearchableCurrencySelect
            label="Desde"
            value={fromCurrency}
            options={currencyOptions}
            disabled={isCurrencyOptionsLoading || isCurrencyOptionsError}
            isLoading={isCurrencyOptionsLoading}
            isError={isCurrencyOptionsError}
            placeholder="Cargando monedas"
            searchPlaceholder="Filtrar moneda de origen"
            onChange={onFromCurrencyChange}
          />

          <div className="hidden h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-zinc-50 text-zinc-500 sm:flex">
            <Repeat2 className="h-4 w-4" aria-hidden="true" />
          </div>

          <SearchableCurrencySelect
            label="Hacia"
            value={toCurrency}
            options={currencyOptions}
            disabled={isCurrencyOptionsLoading || isCurrencyOptionsError}
            isLoading={isCurrencyOptionsLoading}
            isError={isCurrencyOptionsError}
            placeholder="Cargando monedas"
            searchPlaceholder="Filtrar moneda de destino"
            onChange={onToCurrencyChange}
          />
        </div>

        <button
          type="submit"
          disabled={isConverting}
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#00875a] px-4 text-sm font-semibold text-white transition hover:bg-[#007348] disabled:cursor-not-allowed disabled:bg-zinc-400 sm:w-auto"
        >
          <Calculator className="h-4 w-4" aria-hidden="true" />
          {isConverting ? "Convirtiendo" : "Convertir"}
        </button>
      </form>

      <div className="border-t border-zinc-200 bg-zinc-50/60 px-5 py-4">
        {result ? (
          <div className="space-y-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">Resultado</p>
              <p className="mt-1 text-3xl font-semibold text-zinc-950">
                {moneyFormatter.format(result.convertedAmount)} {result.toCurrency}
              </p>
            </div>
            <div className="grid gap-3 text-sm sm:grid-cols-2">
              <div className="rounded-md border border-zinc-200 bg-white px-3 py-2">
                <p className="text-zinc-500">Tasa</p>
                <p className="font-medium text-zinc-950">{moneyFormatter.format(result.rate)}</p>
              </div>
              <div className="rounded-md border border-zinc-200 bg-white px-3 py-2">
                <p className="text-zinc-500">Par</p>
                <p className="font-medium text-zinc-950">
                  {result.fromCurrency} / {result.toCurrency}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <p className="text-sm text-zinc-500">Sin conversión calculada</p>
        )}

        {convertError ? (
          <p className="mt-3 text-sm text-red-700">No se pudo calcular la conversión</p>
        ) : null}
        {saveError ? (
          <p className="mt-3 text-sm text-red-700">No se pudo guardar la cotización</p>
        ) : null}
        {isSaving ? <p className="mt-3 text-sm text-zinc-500">Guardando cotización</p> : null}
      </div>
    </section>
  );
}
