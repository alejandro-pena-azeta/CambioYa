# QuoteService

## Controller

`QuotesController`

## Endpoints

```http
POST /api/quotes
GET /api/quotes/latest?limit=10
```

## Proposito

Guarda cotizaciones calculadas y devuelve el historial reciente para el portal.

Este servicio no calcula conversiones. Recibe una conversion ya calculada, la persiste como `Quote` y permite consultar las ultimas cotizaciones guardadas.

## Save Request

```ts
interface SaveQuoteRequest {
  fromCurrency: string;
  toCurrency: string;
  amount: number;
  convertedAmount: number;
  rate: number;
  calculatedAt: string;
  customerName?: string;
}
```

## Saved Response

```ts
interface SavedQuoteResponse {
  id: string;
  fromCurrency: string;
  toCurrency: string;
  amount: number;
  convertedAmount: number;
  rate: number;
  calculatedAt: string;
  customerName?: string;
  createdAt: string;
}
```

## Flujo de Guardado

1. `QuotesController.SaveAsync` recibe el request.
2. ASP.NET Core valida annotations basicas del DTO.
3. El controller delega a `IQuoteService.SaveAsync`.
4. `QuoteService` normaliza `fromCurrency` y `toCurrency`.
5. `QuoteService` crea una entidad `Quote` con `Id` nuevo y `CreatedAt` actual.
6. Si `CalculatedAt` llega con valor por defecto, se reemplaza por la fecha actual.
7. Si `CustomerName` llega vacio, se guarda como `null`.
8. El servicio persiste la entidad mediante `IQuoteRepository.AddAsync`.
9. La entidad guardada se transforma a `SavedQuoteResponse`.
10. El controller responde `201 Created`.

## Flujo de Ultimas Cotizaciones

1. `QuotesController.GetLatestAsync` recibe `limit`; por defecto usa `10`.
2. El controller delega a `IQuoteService.GetLatestAsync`.
3. `QuoteService` limita el valor con `Math.Clamp(limit, 1, 50)`.
4. El repositorio consulta las cotizaciones ordenadas por `CreatedAt` descendente.
5. El servicio transforma entidades `Quote` a `SavedQuoteResponse`.
6. El controller responde `200 OK`.

## Dependencias

- `IQuoteRepository`
- `QuoteMapper`
- `CambioYaDbContext`, a traves del repositorio
- EF Core SQLite como persistencia local actual

## Codigos HTTP

- `201 Created`: cotizacion guardada correctamente.
- `200 OK`: historial devuelto correctamente.
- `400 Bad Request`: request invalido por annotations.

## Reglas de Negocio

- El monto debe ser mayor a cero.
- El monto convertido debe ser mayor a cero.
- La tasa debe ser mayor a cero.
- `customerName` es opcional y se normaliza a `null` si llega vacio.
- `limit` tiene maximo interno de `50`; el portal usa `10`.
- Las cotizaciones guardadas persisten en SQLite local y se conservan entre reinicios mientras el archivo exista.

## Verificacion Manual

Guardar:

```bash
curl -X POST http://localhost:5281/api/quotes \
  -H "Content-Type: application/json" \
  -d "{\"fromCurrency\":\"USD\",\"toCurrency\":\"PYG\",\"amount\":100,\"convertedAmount\":748000,\"rate\":7480,\"calculatedAt\":\"2026-05-10T00:00:00Z\",\"customerName\":\"Cliente Demo\"}"
```

Listar ultimas:

```bash
curl http://localhost:5281/api/quotes/latest?limit=10
```
