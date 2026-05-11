import { Outlet } from "react-router-dom";

export function AppLayout() {
  return (
    <div className="min-h-screen bg-[#f7f7f5] text-zinc-950">
      <header className="border-b border-zinc-200/80 bg-white/95 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <div className="flex items-start justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <div className="inline-flex items-center rounded-full border border-[#f1d5d6] bg-[#fff5f5] px-3 py-1 text-xs font-medium text-[#ff5a5f]">
                CambioYa
              </div>
              <div className="space-y-1">
                <h1 className="text-3xl font-semibold tracking-tight text-zinc-950">
                  Cotización de moneda
                </h1>
                <p className="text-sm leading-6 text-zinc-500">
                  Consulta cotizaciones, convierte montos y revisa tu historial en un solo lugar.
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <Outlet />
      </main>
    </div>
  );
}
