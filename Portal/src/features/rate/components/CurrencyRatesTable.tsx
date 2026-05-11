import { RefreshCw, Search, ThumbsDown, ThumbsUp, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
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
  pageSize: number;
  currentPage: number;
  onBaseCurrencyChange: (value: string) => void;
  onPageSizeChange: (value: number) => void;
  onPageChange: (value: number) => void;
  onRefresh: () => void;
}

type RefreshStatus = "idle" | "loading" | "success" | "error";

const dateFormatter = new Intl.DateTimeFormat("es-PY", {
  dateStyle: "short",
  timeStyle: "short",
});

function getRateFractionDigits(rate: number) {
  if (rate >= 1) {
    return 3;
  }

  const firstNonZeroDecimalIndex = Math.ceil(-Math.log10(rate));

  return Math.max(3, firstNonZeroDecimalIndex + 2);
}

function getDisplayRate(rate: number) {
  if (!Number.isFinite(rate) || rate <= 0) {
    return null;
  }

  return 1 / rate;
}

function formatRate(rate: number) {
  const fractionDigits = getRateFractionDigits(rate);

  return new Intl.NumberFormat("es-PY", {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(rate);
}

export function CurrencyRatesTable({
  rates,
  isLoading,
  isError,
  baseCurrency,
  currencyOptions,
  isCurrencyOptionsLoading,
  isCurrencyOptionsError,
  pageSize,
  currentPage,
  onBaseCurrencyChange,
  onPageSizeChange,
  onPageChange,
  onRefresh,
}: CurrencyRatesTableProps) {
  const [refreshStatus, setRefreshStatus] = useState<RefreshStatus>("idle");
  const [currencyFilter, setCurrencyFilter] = useState("");
  const resetTimeoutRef = useRef<number | null>(null);
  const completionTimeoutRef = useRef<number | null>(null);
  const loadingStartedAtRef = useRef<number | null>(null);
  const minimumLoadingMs = 700;

  useEffect(() => {
    return () => {
      if (resetTimeoutRef.current !== null) {
        window.clearTimeout(resetTimeoutRef.current);
      }
      if (completionTimeoutRef.current !== null) {
        window.clearTimeout(completionTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (refreshStatus !== "loading") {
      return;
    }

    if (isLoading) {
      return;
    }

    if (resetTimeoutRef.current !== null) {
      window.clearTimeout(resetTimeoutRef.current);
    }
    if (completionTimeoutRef.current !== null) {
      window.clearTimeout(completionTimeoutRef.current);
    }

    const elapsed = loadingStartedAtRef.current ? Date.now() - loadingStartedAtRef.current : minimumLoadingMs;
    const remainingDelay = Math.max(0, minimumLoadingMs - elapsed);

    completionTimeoutRef.current = window.setTimeout(() => {
      if (isError) {
        setRefreshStatus("error");
      } else if (rates) {
        setRefreshStatus("success");
      } else {
        setRefreshStatus("idle");
        return;
      }

      resetTimeoutRef.current = window.setTimeout(() => {
        setRefreshStatus("idle");
      }, 1000);
    }, remainingDelay);
  }, [isError, isLoading, rates, refreshStatus]);

  function startRefreshFeedback() {
    if (resetTimeoutRef.current !== null) {
      window.clearTimeout(resetTimeoutRef.current);
    }
    if (completionTimeoutRef.current !== null) {
      window.clearTimeout(completionTimeoutRef.current);
    }

    loadingStartedAtRef.current = Date.now();
    setRefreshStatus("loading");
  }

  function handleRefresh() {
    startRefreshFeedback();
    onRefresh();
  }

  function handleBaseCurrencyChange(value: string) {
    startRefreshFeedback();
    onBaseCurrencyChange(value);
  }

  function handleCurrencyFilterChange(value: string) {
    setCurrencyFilter(value);
    onPageChange(1);
  }

  function clearCurrencyFilter() {
    setCurrencyFilter("");
    onPageChange(1);
  }

  const namesByCode = new Map(currencyOptions.map((option) => [option.code, option.name]));
  const normalizedFilter = currencyFilter.trim().toLowerCase();
  const entries = Object.entries(rates?.conversionRates ?? {}).sort(([left], [right]) =>
    left.localeCompare(right),
  );
  const filteredEntries = entries.filter(([code]) => {
    const currencyName = namesByCode.get(code) ?? "";

    return (
      normalizedFilter.length === 0 ||
      code.toLowerCase().includes(normalizedFilter) ||
      currencyName.toLowerCase().includes(normalizedFilter)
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

  function renderRefreshIcon() {
    if (refreshStatus === "success") {
      return <ThumbsUp className="h-4 w-4" aria-hidden="true" />;
    }

    if (refreshStatus === "error") {
      return <ThumbsDown className="h-4 w-4" aria-hidden="true" />;
    }

    return (
      <span
        className="inline-flex h-4 w-4 items-center justify-center"
        style={
          refreshStatus === "loading"
            ? { animation: "refresh-spin 1.05s linear infinite", transformOrigin: "50% 50%" }
            : undefined
        }
      >
        <RefreshCw className="h-4 w-4" aria-hidden="true" />
      </span>
    );
  }

  return (
    <section className="overflow-hidden rounded-md border border-zinc-200 bg-white shadow-sm">
      <style>{`
        @keyframes refresh-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
      <div className="relative border-b border-zinc-200 bg-[#fffaf9] px-4 py-4">
        <button
          type="button"
          onClick={handleRefresh}
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#f1d5d6] bg-white text-[#ff5a5f] transition hover:bg-[#fff5f5]"
          aria-label="Actualizar cotizaciones"
          title="Actualizar cotizaciones"
        >
          {renderRefreshIcon()}
        </button>
        <div className="space-y-4 pr-12">
          <div className="space-y-1">
            <h2 className="text-lg font-semibold text-zinc-950">Tabla de cotizaciones</h2>
            <p className="text-sm text-zinc-500">Base {rates?.baseCode ?? baseCurrency}</p>
          </div>
        </div>
        <div className="mt-4 rounded-2xl border border-[#f1d5d6] bg-white px-3 py-2 shadow-sm">
          <SearchableCurrencySelect
            label="Moneda base"
            value={baseCurrency}
            options={currencyOptions}
            disabled={isCurrencyOptionsLoading || isCurrencyOptionsError}
            isLoading={isCurrencyOptionsLoading}
            isError={isCurrencyOptionsError}
            placeholder="Cargando monedas"
            searchPlaceholder="Filtrar moneda base"
            onChange={handleBaseCurrencyChange}
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-zinc-200 text-sm">
          <thead className="bg-zinc-100 text-left text-xs font-semibold uppercase text-zinc-600">
            <tr>
              <th className="px-4 py-3">Moneda</th>
              <th className="px-4 py-3 text-right">Cotización</th>
            </tr>
            <tr className="bg-zinc-50">
              <th className="px-4 py-2" colSpan={2}>
                <label className="flex h-9 max-w-sm items-center gap-2 rounded-md border border-zinc-300 bg-white px-3 text-zinc-500">
                  <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <input
                    type="search"
                    value={currencyFilter}
                    onChange={(event) => handleCurrencyFilterChange(event.target.value)}
                    placeholder="Buscar por moneda o nombre..."
                    className="w-full bg-transparent text-sm font-normal normal-case text-zinc-900 outline-none placeholder:text-zinc-400"
                  />
                  {currencyFilter.length > 0 ? (
                    <button
                      type="button"
                      onClick={clearCurrencyFilter}
                      className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-zinc-500 hover:bg-zinc-100"
                      aria-label="Limpiar filtro"
                      title="Limpiar filtro"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  ) : null}
                </label>
              </th>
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
                  No hay monedas para ese filtro
                </td>
              </tr>
            ) : null}

            {visibleEntries.map(([code, rate]) => {
              const displayRate = getDisplayRate(rate);

              return (
                <tr key={code} className="hover:bg-zinc-50">
                  <td className="px-4 py-3">
                    <div className="font-medium text-zinc-950">{code}</div>
                    <div className="text-xs text-zinc-500">{rates?.baseCode ?? baseCurrency}</div>
                  </td>
                  <td className="px-4 py-3 text-right font-medium">
                    {displayRate === null ? "Sin tasa" : formatRate(displayRate)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {entries.length > 0 || rates ? (
        <div className="border-t border-zinc-200 bg-white px-4 py-3">
          <div className="flex flex-col gap-3">
            {entries.length > 0 ? (
              <p className="text-sm text-zinc-500">
                Mostrando {startIndex}-{endIndex} de {totalItems}
              </p>
            ) : null}

            {entries.length > 0 ? (
              <div className="flex flex-nowrap items-center gap-3 self-end">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={safePage <= 1}
                    onClick={() => onPageChange(safePage - 1)}
                    className="h-9 rounded-md border border-zinc-300 px-3 text-sm text-zinc-700 hover:bg-zinc-100 disabled:cursor-not-allowed disabled:text-zinc-400"
                  >
                    Anterior
                  </button>
                  <span className="min-w-16 text-center text-sm font-medium text-zinc-600">
                    {safePage} / {totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={safePage >= totalPages}
                    onClick={() => onPageChange(safePage + 1)}
                    className="h-9 rounded-md border border-zinc-300 px-3 text-sm text-zinc-700 hover:bg-zinc-100 disabled:cursor-not-allowed disabled:text-zinc-400"
                  >
                    Siguiente
                  </button>
                </div>
                <label className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-zinc-500">
                  <span>Filas</span>
                  <select
                    value={pageSize}
                    onChange={(event) => onPageSizeChange(Number(event.target.value))}
                    className="h-9 rounded-md border border-zinc-300 bg-white px-3 text-sm outline-none focus:border-[#ff5a5f] focus:ring-2 focus:ring-[#ffe5e6]"
                  >
                    {[10, 20, 40].map((size) => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            ) : null}

            {rates ? (
              <p className="border-t border-zinc-100 pt-3 text-sm text-zinc-500">
                Actualizado {lastUpdateText} y siguiente actualización {nextUpdateText}
              </p>
            ) : null}
          </div>
        </div>
      ) : null}
    </section>
  );
}
