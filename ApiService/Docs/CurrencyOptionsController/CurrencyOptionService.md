# CurrencyOptionService

## Controller

`CurrencyOptionsController`

## Endpoint

```http
GET /api/currency-options
```

## Proposito

Devuelve el listado de monedas disponibles para usar en selects, filtros y formularios del portal.

Este servicio toma como fuente de verdad el diccionario `CurrencyCatalog.SupportedCurrencies` en `ApiService/Utilities`.

## Flujo

1. `CurrencyOptionsController.GetAsync` recibe la solicitud.
2. El controller delega la obtencion de opciones a `ICurrencyOptionService.GetOptionsAsync`.
3. `CurrencyOptionService` toma los valores de `CurrencyCatalog.SupportedCurrencies`.
4. El servicio ordena las opciones por codigo.
5. El controller responde `200 OK` con la lista.

## Response

```ts
interface CurrencyOptionResponse {
  code: string;
  name: string;
}
```

## Dependencias

- `CurrencyCatalog` en `ApiService/Utilities`
- `CurrencyCatalogEntry`

## Reglas de Negocio

- Solo se devuelven codigos ISO 4217 de 3 letras.
- El listado debe ser estable y utilizable por el frontend como fuente de select.
- El endpoint no requiere base de datos para responder.

## Verificacion Manual

```bash
curl http://localhost:5281/api/currency-options
```
