# Feature - Quote

## Proposito

Gestiona la cotizacion de moneda en CambioYa: muestra cotizaciones vigentes, calcula conversiones, guarda cotizaciones y lista las ultimas 10.

## Pantallas

- `/`: tabla de cotizaciones, formulario de conversion e historial reciente.

## API Publica

```ts
export { HomePage } from "@/features/quote";
```

## Endpoints Esperados

La base URL se configura con `VITE_API_BASE_URL`.

- `GET /currency-rates?baseCurrency=PYG`: devuelve la tabla de cotizaciones para la moneda base elegida.
- `GET /currency-options`: devuelve el listado de monedas disponibles para selects.
- `POST /currency-conversions`: calcula una conversion.
- `POST /quotes`: guarda una cotizacion calculada.
- `GET /quotes/latest?limit=10`: lista las ultimas 10 cotizaciones.

## Contratos

```ts
interface CurrencyRate {
  id: string;
  currencyCode: string;
  currencyName: string;
  buyRate: number;
  sellRate: number;
  updatedAt: string;
}

interface ConversionRequest {
  fromCurrency: string;
  toCurrency: string;
  amount: number;
}

interface ConversionResult extends ConversionRequest {
  convertedAmount: number;
  rate: number;
  calculatedAt: string;
}

interface SavedQuote extends ConversionResult {
  id: string;
  customerName?: string;
  createdAt: string;
}
```

## Estado

- React Query administra datos remotos y cache.
- Zustand mantiene el borrador del formulario de conversion.
- La tabla de cotizaciones refresca automaticamente cada 10 minutos.

## Reglas

- La conversion debe calcularse mediante el endpoint remoto.
- Solo se puede guardar una cotizacion despues de obtener un resultado de conversion.
- Al guardar, se invalida el historial reciente para refrescar las ultimas cotizaciones.
