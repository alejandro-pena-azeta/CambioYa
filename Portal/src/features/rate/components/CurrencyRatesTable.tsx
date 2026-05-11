import { RefreshCw } from "lucide-react";
import { SearchableCurrencySelect, type CurrencyOption } from "@/features/currency";
import type { ExchangeRateTableResponse } from "@/features/rate/types";

interface CurrencyRatesTableProps {
  rates: ExchangeRateTableResponse | undefined;
  isLoading: boolean;
  isError: boolean;
  baseCurrency: string;
  currencyOptions: CurrencyOption[];
  isCurrencyOptionsLoading: boolean;
  isCurrencyOptionsError: boolean;
  searchValue: string;
  pageSize: number;
  currentPage: number;
  onBaseCurrencyChange: (value: string) => void;
  onSearchChange: (value: string) => void;
  onPageSizeChange: (value: number) => void;
  onPageChange: (value: number) => void;
  onRefresh: () => void;
}

const moneyFormatter = new Intl.NumberFormat("es-PY", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 6,
});

const dateFormatter = new Intl.DateTimeFormat("es-PY", {
  dateStyle: "short",
  timeStyle: "short",
});

export function CurrencyRatesTable({
  rates,
  isLoading,
  isError,
  baseCurrency,
  currencyOptions,
  isCurrencyOptionsLoading,
  isCurrencyOptionsError,
  searchValue,
  pageSize,
  currentPage,
  onBaseCurrencyChange,
  onSearchChange,
  onPageSizeChange,
  onPageChange,
  onRefresh,
}: CurrencyRatesTableProps) {
  const optionsByCode = new Map(currencyOptions.map((option) => [option.code, option.name]));
  const entries = Object.entries(rates?.conversionRates ?? {}).sort(([left], [right]) =>
    left.localeCompare(right),
  );
  const normalizedSearch = searchValue.trim().toLowerCase();
  const filteredEntries = entries.filter(([code]) => {
    const optionName = optionsByCode.get(code) ?? "";
    return (
      normalizedSearch.length === 0 ||
      code.toLowerCase().includes(normalizedSearch) ||
      optionName.toLowerCase().includes(normalizedSearch)
    );
  });
  const totalItems = filteredEntries.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(Math.max(currentPage, 1), totalPages);
  const startIndex = totalItems === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const endIndex = totalItems === 0 ? 0 : Math.min(safePage * pageSize, totalItems);
  const visibleEntries = filteredEntries.slice((safePage - 1) * pageSize, safePage * pageSize);
  const lastUpdate = rates ? new Date(rates.timeLastUpdateUtc) : null;
  const nextUpdate = rates ? new Date(rates.timeNextUpdateUtc) : null;
  const lastUpdateText =
    lastUpdate && !Number.isNaN(lastUpdate.getTime()) ? dateFormatter.format(lastUpdate) : "Sin fecha";
  const nextUpdateText =
    nextUpdate && !Number.isNaN(nextUpdate.getTime()) ? dateFormatter.format(nextUpdate) : "Sin fecha";

  return (
    <section className="rounded-md border border-zinc-200 bg-white">
      <div className="relative border-b border-zinc-200 px-4 py-3">
        <button
          type="button"
          onClick={onRefresh}
          className="absolute right-4 top-3 inline-flex h-9 w-9 items-center justify-center rounded-md border border-zinc-300 text-zinc-700 hover:bg-zinc-100"
          aria-label="Actualizar cotizaciones"
          title="Actualizar cotizaciones"
        >
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
        </button>
        <div className="space-y-3 pr-12">
          <div className="space-y-1">
            <h2 className="text-base font-semibold text-zinc-950">Tabla de cotizaciones</h2>
            <p className="text-sm text-zinc-500">Base {rates?.baseCode ?? baseCurrency}</p>
          </div>
          <div className="flex flex-wrap items-end gap-3">
            <label className="space-y-1">
              <span className="block text-xs font-medium uppercase tracking-wide text-zinc-500">
                Filtrar
              </span>
              <input
                type="search"
                value={searchValue}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="Moneda o nombre"
                className="h-9 w-56 rounded-md border border-zinc-300 bg-white px-3 text-sm outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
              />
            </label>
            <label className="space-y-1">
              <span className="block text-xs font-medium uppercase tracking-wide text-zinc-500">
                Filas
              </span>
              <select
                value={pageSize}
                onChange={(event) => onPageSizeChange(Number(event.target.value))}
                className="h-9 rounded-md border border-zinc-300 bg-white px-3 text-sm outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
              >
                {[10, 20, 40].map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
        <div className="mt-3 rounded-md border border-emerald-100 bg-emerald-50/70 px-3 py-2">
          <SearchableCurrencySelect
            label="Moneda base"
            value={baseCurrency}
            options={currencyOptions}
            disabled={isCurrencyOptionsLoading || isCurrencyOptionsError}
            isLoading={isCurrencyOptionsLoading}
            isError={isCurrencyOptionsError}
            placeholder="Cargando monedas"
            searchPlaceholder="Filtrar moneda base"
            onChange={onBaseCurrencyChange}
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-zinc-200 text-sm">
          <thead className="bg-zinc-100 text-left text-xs font-semibold uppercase text-zinc-600">
            <tr>
              <th className="px-4 py-3">Moneda</th>
              <th className="px-4 py-3 text-right">Tasa</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100">
            {isLoading ? (
              <tr>
                <td className="px-4 py-6 text-center text-zinc-500" colSpan={2}>
                  Cargando cotizaciones
                </td>
              </tr>
            ) : null}

            {isError ? (
              <tr>
                <td className="px-4 py-6 text-center text-red-700" colSpan={2}>
                  No se pudieron cargar las cotizaciones
                </td>
              </tr>
            ) : null}

            {!isLoading && !isError && entries.length === 0 ? (
              <tr>
                <td className="px-4 py-6 text-center text-zinc-500" colSpan={2}>
                  Sin cotizaciones disponibles
                </td>
              </tr>
            ) : null}

            {!isLoading && !isError && entries.length > 0 && filteredEntries.length === 0 ? (
              <tr>
                <td className="px-4 py-6 text-center text-zinc-500" colSpan={2}>
                  No hay resultados para el filtro
                </td>
              </tr>
            ) : null}

            {visibleEntries.map(([code, rate]) => (
              <tr key={code} className="hover:bg-zinc-50">
                <td className="px-4 py-3">
                  <div className="font-medium text-zinc-950">{code}</div>
                  <div className="text-xs text-zinc-500">{optionsByCode.get(code) ?? "Moneda"}</div>
                </td>
                <td className="px-4 py-3 text-right font-medium">{moneyFormatter.format(rate)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {entries.length > 0 ? (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 px-4 py-3 text-sm text-zinc-500">
          <p>
            Mostrando {startIndex}-{endIndex} de {totalItems}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => onPageChange(safePage - 1)}
              className="rounded-md border border-zinc-300 px-3 py-1.5 text-sm text-zinc-700 hover:bg-zinc-100 disabled:cursor-not-allowed disabled:text-zinc-400"
            >
              Anterior
            </button>
            <span className="min-w-20 text-center text-sm text-zinc-600">
              {safePage} / {totalPages}
            </span>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => onPageChange(safePage + 1)}
              className="rounded-md border border-zinc-300 px-3 py-1.5 text-sm text-zinc-700 hover:bg-zinc-100 disabled:cursor-not-allowed disabled:text-zinc-400"
            >
              Siguiente
            </button>
          </div>
        </div>
      ) : null}

      {rates ? (
        <div className="border-t border-zinc-200 px-4 py-3 text-sm text-zinc-500">
          Actualizado {lastUpdateText} y siguiente actualizacion {nextUpdateText}
        </div>
      ) : null}
    </section>
  );
}
