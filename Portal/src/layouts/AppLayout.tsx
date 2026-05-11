import { Outlet } from "react-router-dom";
import { RefreshCw } from "lucide-react";

export function AppLayout() {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950">
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-sm font-medium text-emerald-700">CambioYa</p>
            <h1 className="text-2xl font-semibold tracking-normal text-zinc-950">
              Cotizacion de moneda
            </h1>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-md border border-zinc-200 bg-zinc-50 text-zinc-700">
            <RefreshCw aria-hidden="true" className="h-5 w-5" />
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <Outlet />
      </main>
    </div>
  );
}
