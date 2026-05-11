# ExchangeRateApiIntegration

## Proposito

Encapsula las llamadas HTTP al proveedor externo ExchangeRate-API para obtener tasas de cambio por moneda base.

## Endpoint Consumido

```http
GET https://v6.exchangerate-api.com/v6/<api-key>/latest/<baseCurrency>
```

## Flujo

1. Recibe una moneda base como `USD`, `PYG` o cualquier otro codigo soportado.
2. Construye la ruta del endpoint con la API key configurada.
3. Ejecuta la peticion HTTP mediante `HttpClient`.
4. Deserializa la respuesta al modelo `ExchangeRateApiResponse`.
5. Devuelve la respuesta al servicio consumidor.

## Dependencias

- `ExchangeRateApiOptions`
- `HttpClient`
- `ExchangeRateApiResponse`

## Reglas

- La API key no debe quedar hardcodeada.
- La integracion solo debe conocer la URL del proveedor y el codigo base.
- Si el proveedor responde sin payload, se considera error de configuracion o de red.
