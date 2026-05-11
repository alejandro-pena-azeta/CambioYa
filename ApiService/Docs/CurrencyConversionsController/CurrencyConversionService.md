# CurrencyConversionService

## Controller

`CurrencyConversionsController`

## Endpoint

```http
POST /api/currency-conversions
```

## Proposito

Calcula la conversion entre dos monedas soportadas por CambioYa usando ExchangeRate-API como fuente de tasas.

El servicio consulta la moneda base solicitada al proveedor externo y usa la tasa devuelta para convertir al destino. No guarda la cotizacion; el guardado corresponde a `QuoteService`.

## Request

```ts
interface ConversionRequest {
  fromCurrency: string;
  toCurrency: string;
  amount: number;
}
```

## Response

```ts
interface ConversionResponse {
  fromCurrency: string;
  toCurrency: string;
  amount: number;
  convertedAmount: number;
  rate: number;
  calculatedAt: string;
}
```

## Flujo

1. `CurrencyConversionsController.ConvertAsync` recibe el request.
2. ASP.NET Core valida annotations basicas del DTO.
3. El controller rechaza conversiones donde origen y destino sean la misma moneda.
4. El controller delega a `ICurrencyConversionService.ConvertAsync`.
5. `CurrencyConversionService` normaliza los codigos de moneda con `Trim()` y `ToUpperInvariant()`.
6. El servicio consulta `IExchangeRateApiIntegration.GetLatestRatesAsync` usando la moneda origen como base.
7. Si la respuesta no es exitosa o la moneda destino no existe, el servicio devuelve `null`.
8. El controller transforma `null` en `422 Unprocessable Entity`.
9. Si ambas monedas existen, el servicio calcula el resultado y responde `ConversionResponse`.

## Formula Actual

La respuesta del proveedor devuelve tasas respecto de la moneda base solicitada.

```text
convertedAmount = amount * conversionRates[toCurrency]
rate = conversionRates[toCurrency]
```

El resultado convertido se conserva con precision de hasta 6 decimales y la tasa a 6 decimales.

## Dependencias

- `IExchangeRateApiIntegration`
- `ExchangeRateApiOptions`
- `HttpClient`

## Codigos HTTP

- `200 OK`: conversion calculada correctamente.
- `400 Bad Request`: request invalido por annotations o misma moneda origen/destino.
- `422 Unprocessable Entity`: moneda de origen o destino no soportada.

## Reglas de Negocio

- `amount` debe ser mayor a cero.
- `fromCurrency` y `toCurrency` deben tener 3 caracteres.
- Origen y destino deben ser monedas distintas.
- La conversion no persiste datos.
- Las tasas se calculan con `decimal`.
- Si la moneda base no esta soportada, el servicio no calcula la conversion.

## Verificacion Manual

```bash
curl -X POST http://localhost:5281/api/currency-conversions \
  -H "Content-Type: application/json" \
  -d "{\"fromCurrency\":\"PYG\",\"toCurrency\":\"USD\",\"amount\":100}"
```
