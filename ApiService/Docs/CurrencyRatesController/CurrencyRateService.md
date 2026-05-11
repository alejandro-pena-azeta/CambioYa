# CurrencyRateService

## Controller

`CurrencyRatesController`

## Endpoint

```http
GET /api/currency-rates?baseCurrency=PYG
```

## Proposito

Devuelve la tabla vigente de cotizaciones de moneda disponible para CambioYa usando ExchangeRate-API como fuente externa.

Este servicio no calcula conversiones ni guarda datos del usuario. Su responsabilidad es consultar el proveedor externo con una moneda base y devolver la respuesta normalizada como contrato HTTP para el portal.

## Flujo

1. `CurrencyRatesController.GetAsync` recibe la solicitud HTTP.
2. El controller delega la consulta a `ICurrencyRateService.GetRatesAsync`.
3. `CurrencyRateService` solicita las cotizaciones a `IExchangeRateApiIntegration.GetLatestRatesAsync`.
4. La integracion llama a `https://v6.exchangerate-api.com/v6/<api-key>/latest/<baseCurrency>`.
5. El servicio devuelve la respuesta normalizada del proveedor.
6. El controller responde `200 OK` si `result` es `success`.

## Dependencias

- `IExchangeRateApiIntegration`
- `ExchangeRateApiOptions`
- `HttpClient`

## Response

```ts
interface ExchangeRateApiResponse {
  result: string;
  documentation: string;
  termsOfUse: string;
  timeLastUpdateUnix: number;
  timeLastUpdateUtc: string;
  timeNextUpdateUnix: number;
  timeNextUpdateUtc: string;
  baseCode: string;
  conversionRates: Record<string, number>;
}
```

## Reglas de Negocio

- La moneda base se recibe por query string y por defecto es `PYG`.
- La moneda base debe existir en `CurrencyCatalog`.
- El proveedor externo devuelve las tasas respecto de esa base.
- `conversionRates` se devuelve como diccionario.
- Si el proveedor responde con error, el controller retorna `422`.

## Errores Esperados

- `422 Unprocessable Entity` si la moneda base no esta soportada.
- `422 Unprocessable Entity` si la configuracion del proveedor es invalida o la cuota se agoto.

## Verificacion Manual

```bash
curl "http://localhost:5281/api/currency-rates?baseCurrency=PYG"
```
