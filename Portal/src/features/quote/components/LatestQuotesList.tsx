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
    <section className="rounded-md border border-zinc-200 bg-white">
      <div className="border-b border-zinc-200 px-4 py-3">
        <h2 className="text-base font-semibold text-zinc-950">Ultimas 10 cotizaciones</h2>
      </div>

      <div className="divide-y divide-zinc-100">
        {isLoading ? (
          <p className="px-4 py-6 text-center text-sm text-zinc-500">Cargando historial</p>
        ) : null}

        {isError ? (
          <p className="px-4 py-6 text-center text-sm text-red-700">
            No se pudo cargar el historial
          </p>
        ) : null}

        {!isLoading && !isError && quotes.length === 0 ? (
          <p className="px-4 py-6 text-center text-sm text-zinc-500">
            Sin cotizaciones guardadas
          </p>
        ) : null}

        {quotes.map((quote) => (
          <article key={quote.id} className="px-4 py-3">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-zinc-950">
                  {quote.fromCurrency} a {quote.toCurrency}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-zinc-950">
                  {moneyFormatter.format(quote.convertedAmount)}
                </p>
                <p className="text-xs text-zinc-500">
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
