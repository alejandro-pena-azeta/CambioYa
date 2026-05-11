import type { SavedQuote } from "@/features/quote/types";

interface LatestQuotesListProps {
  quotes: SavedQuote[];
  isLoading: boolean;
  isError: boolean;
}

const moneyFormatter = new Intl.NumberFormat("es-PY", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 6,
});

const dateFormatter = new Intl.DateTimeFormat("es-PY", {
  dateStyle: "short",
  timeStyle: "short",
});

export function LatestQuotesList({ quotes, isLoading, isError }: LatestQuotesListProps) {
  return (
    <section className="overflow-hidden rounded-md border border-zinc-200 bg-white shadow-sm">
      <div className="border-b border-zinc-200 bg-[#fffaf9] px-4 py-3">
        <h2 className="text-sm font-semibold text-zinc-950">Últimas 10 cotizaciones</h2>
      </div>

      <div className="divide-y divide-zinc-100">
        {isLoading ? (
          <p className="px-4 py-5 text-center text-sm text-zinc-500">Cargando historial</p>
        ) : null}

        {isError ? (
          <p className="px-4 py-5 text-center text-sm text-red-700">
            No se pudo cargar el historial
          </p>
        ) : null}

        {!isLoading && !isError && quotes.length === 0 ? (
          <p className="px-4 py-5 text-center text-sm text-zinc-500">
            Sin cotizaciones guardadas
          </p>
        ) : null}

        {quotes.map((quote) => (
          <article key={quote.id} className="px-4 py-2.5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-zinc-950">
                  {quote.fromCurrency} a {quote.toCurrency}
                </p>
                <p className="mt-1 text-xs text-zinc-500">
                  {moneyFormatter.format(quote.amount)} {quote.fromCurrency} · Tasa{" "}
                  {moneyFormatter.format(quote.rate)}
                </p>
              </div>
              <div className="shrink-0 text-right">
                <p className="text-sm font-semibold text-zinc-950">
                  {moneyFormatter.format(quote.convertedAmount)} {quote.toCurrency}
                </p>
                <p className="mt-1 text-xs text-zinc-500">
                  {dateFormatter.format(new Date(quote.createdAt))}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
