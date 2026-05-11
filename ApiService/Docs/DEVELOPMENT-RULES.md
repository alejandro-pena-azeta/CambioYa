# Development Rules - ApiService

Este documento define el estandar obligatorio de desarrollo para `ApiService`, la API de CambioYa. El proyecto usa C# con ASP.NET Core 8 y debe exponer los servicios necesarios para cotizacion de moneda, conversion, guardado de cotizaciones y consulta de historial reciente.

Todo cambio nuevo debe respetar este estandar. Si una implementacion necesita apartarse de estas reglas, la decision debe quedar documentada en este archivo o en la documentacion tecnica de la feature correspondiente antes de cerrar el cambio.

## Objetivo

- Mantener una API simple, tipada y facil de evolucionar.
- Separar responsabilidades entre controladores, servicios, repositorios, integraciones y modelos.
- Evitar que los controladores acumulen reglas de negocio, acceso a datos o llamadas externas.
- Mantener contratos claros para el portal web y para integraciones futuras.
- Usar nullable reference types como contrato basico de seguridad de tipos.

## Stack Actual

- .NET 8.
- ASP.NET Core 8 Web API.
- C# con `Nullable` habilitado.
- Controllers MVC.
- Swagger/OpenAPI con `Swashbuckle.AspNetCore`.
- EF Core SQLite como persistencia local de desarrollo.
- Inyeccion de dependencias nativa de ASP.NET Core.

## Comandos Para Levantar el Proyecto

Desde la raiz del repositorio:

```bash
cd ApiService
dotnet restore
dotnet run --launch-profile http
```

Con el perfil `http`, la API queda disponible en `http://localhost:5281` y Swagger en `http://localhost:5281/swagger`.

Si se necesita levantar tambien HTTPS:

```bash
cd ApiService
dotnet run --launch-profile https
```

Con el perfil `https`, la API queda disponible en `https://localhost:7154` y `http://localhost:5281`.

## Estructura Actual y Objetivo

```text
ApiService/
|-- Controllers/                 # Endpoints HTTP y validacion superficial de requests
|-- DbContexts/                  # DbContext y configuracion de persistencia
|-- Docs/                        # Documentacion tecnica del servicio
|   |-- <ControllerName>/        # Documentacion del controller y servicios asociados
|   |   `-- <ServiceName>.md     # Funcionamiento del servicio usado por el controller
|-- Integrations/                # Clientes para APIs externas de cotizacion, si aplican
|-- Interfaces/
|   |-- Integrations/            # Contratos de clientes externos
|   |-- Repositories/            # Contratos de acceso a datos
|   `-- Services/                # Contratos de logica de negocio
|-- Models/
|   |-- Entities/                # Entidades de persistencia
|   |-- Mappers/                 # Conversion entre entidades, requests y responses
|   |-- Requests/                # DTOs de entrada HTTP
|   |-- Responses/               # DTOs de salida HTTP
|   `-- Validators/              # Validadores de requests o reglas reutilizables
|-- Repositories/                # Implementaciones de acceso a datos
|-- Services/                    # Casos de uso y reglas de negocio
|-- Setups/                      # Extension methods para registrar dependencias/configuracion
|-- Utilities/                   # Helpers puros y reutilizables
|-- Program.cs                   # Bootstrap de la aplicacion
|-- appsettings.json
`-- appsettings.Development.json
```

La estructura ya existe y debe mantenerse. Crear archivos dentro de estas carpetas segun la responsabilidad; no crear capas paralelas sin una razon tecnica clara.

## Endpoints del Dominio

La API debe cubrir estos casos de uso para el portal:

- `GET /api/currency-rates?baseCurrency=PYG`: devuelve la tabla de cotizaciones vigente para una moneda base.
- `GET /api/currency-options`: devuelve el listado de monedas disponibles para selects y filtros.
- `POST /api/currency-conversions`: calcula una conversion de moneda.
- `POST /api/quotes`: guarda una cotizacion calculada.
- `GET /api/quotes/latest?limit=10`: devuelve las ultimas cotizaciones guardadas.

Los nombres finales pueden ajustarse si se define una convencion distinta, pero deben mantenerse consistentes con el contrato documentado para el portal.

## Reglas de Controllers

1. Los controllers deben vivir en `Controllers/`.
2. Usar `[ApiController]` y rutas explicitas con prefijo `api`.
3. Un controller debe delegar reglas de negocio a servicios.
4. No acceder directamente a `DbContext`, repositorios o integraciones externas desde controllers.
5. No devolver entidades de persistencia directamente; devolver modelos de `Models/Responses`.
6. Usar `ActionResult<T>` para respuestas tipadas.
7. Mapear errores esperados a codigos HTTP claros: `400`, `404`, `409`, `422` o `500`, segun corresponda.
8. Mantener nombres del dominio: `CurrencyRatesController`, `CurrencyOptionsController`, `CurrencyConversionsController`, `QuotesController`.

## Reglas de Services

- Los servicios viven en `Services/` y sus interfaces en `Interfaces/Services/`.
- Contienen reglas de negocio y coordinan repositorios e integraciones.
- No deben depender de ASP.NET Core MVC ni de tipos HTTP como `ControllerBase`, `HttpContext` o `IActionResult`.
- Deben recibir y devolver modelos del dominio o DTOs internos claramente tipados.
- La conversion de moneda debe estar en un servicio dedicado, por ejemplo `ICurrencyConversionService`.
- El guardado y consulta de cotizaciones debe estar en un servicio dedicado, por ejemplo `IQuoteService`.

## Reglas de Repositories y DbContexts

- `DbContexts/` contiene el contexto de persistencia y configuraciones relacionadas.
- La persistencia actual debe funcionar con EF Core SQLite mediante `UseSqlite`.
- La base local debe persistir en un archivo del proyecto o de la carpeta de ejecucion, por ejemplo `CambioYa.db`.
- Los datos semilla necesarios para desarrollo deben registrarse al iniciar la aplicacion, sin depender de archivos externos.
- `Repositories/` contiene acceso a datos; sus contratos viven en `Interfaces/Repositories/`.
- Los repositorios no deben implementar reglas de negocio.
- No exponer `IQueryable` hacia services o controllers salvo una necesidad justificada.
- Las entidades viven en `Models/Entities/`.
- Las operaciones de escritura deben ser transaccionales cuando modifiquen mas de una entidad.

## Reglas de Integrations

- Clientes para servicios externos viven en `Integrations/`.
- Sus contratos viven en `Interfaces/Integrations/`.
- No llamar APIs externas directamente desde controllers.
- Configurar URLs, API keys y timeouts desde `appsettings` o variables de entorno, no con valores hardcodeados.
- Centralizar `HttpClient` mediante `IHttpClientFactory` cuando se agreguen integraciones HTTP.
- Manejar timeouts, errores remotos y respuestas incompletas de forma explicita.

## Models, DTOs y Mappers

- Requests HTTP viven en `Models/Requests/`.
- Responses HTTP viven en `Models/Responses/`.
- Entidades de base de datos viven en `Models/Entities/`.
- Mappers viven en `Models/Mappers/`.
- Validators viven en `Models/Validators/`.
- No reutilizar entidades como requests o responses.
- Los DTOs deben usar tipos no anulables cuando el campo sea obligatorio.
- Para dinero y tasas usar `decimal`, no `double` ni `float`.
- Para fechas usar `DateTimeOffset` cuando represente un instante real.

## Validacion

- Validar entrada en DTOs y validators antes de ejecutar reglas de negocio.
- El monto de conversion debe ser mayor a cero.
- Las monedas deben validarse por codigo ISO o por el catalogo soportado por la API.
- `limit` para ultimas cotizaciones debe tener un maximo controlado; el portal usa `10`.
- No confiar en datos de integraciones externas sin validar estructura y rangos.

## Configuracion

- `Program.cs` debe quedar enfocado en bootstrap.
- Registros de dependencias por area deben moverse a extension methods en `Setups/` cuando crezcan.
- No guardar secretos en `appsettings.json`.
- `appsettings.Development.json` puede contener valores locales no sensibles.
- CORS debe configurarse solo cuando el portal lo necesite y con origenes explicitos.

## Swagger y Contratos

- Swagger debe estar habilitado en desarrollo.
- Cada endpoint publico debe tener responses claras y modelos tipados.
- Mantener nombres de requests/responses estables para no romper el portal.
- Si cambia un contrato consumido por el portal, actualizar tambien `Portal/docs/features/quote.md`.

## Integracion Externa

- ExchangeRate-API es la fuente externa de tasas de cambio.
- La API key debe configurarse por variables de entorno o configuracion segura.
- Los servicios de tasas y conversion no deben depender de datos semilla locales como fuente principal.

## Estandar de Documentacion por Controller

Este es un estandar obligatorio de desarrollo para `ApiService`.

- Cada controller debe tener una carpeta propia dentro de `Docs/`.
- El nombre de la carpeta debe coincidir con el controller, por ejemplo `Docs/QuotesController/`.
- Cada servicio usado directamente por ese controller debe tener un `.md` dentro de esa carpeta.
- El documento del servicio debe explicar proposito, endpoint asociado, flujo, dependencias, reglas de negocio, errores esperados y verificacion manual.
- Si un controller empieza a usar un servicio nuevo, crear o actualizar su documento en el mismo cambio.
- No se considera completo un cambio que agregue o modifique controllers/services sin actualizar esta documentacion.

## Manejo de Errores

- No exponer stack traces ni detalles internos en respuestas HTTP.
- Usar logs del servidor para diagnostico.
- Diferenciar errores de validacion, errores de negocio y errores inesperados.
- Las respuestas de error deben ser consistentes; preferir `ProblemDetails` cuando aplique.

## Async y Performance

- Usar APIs async para I/O: base de datos, HTTP externo y archivos.
- Los nombres de metodos async deben terminar en `Async`.
- Aceptar `CancellationToken` en servicios, repositorios e integraciones.
- Evitar operaciones bloqueantes como `.Result` o `.Wait()`.
- No recalcular cotizaciones si existe una fuente/cache vigente definida por negocio.

## Testing y Verificacion

- Para reglas de negocio, agregar tests unitarios de services.
- Para endpoints criticos, agregar tests de integracion cuando exista proyecto de tests.
- Antes de merge, ejecutar:

```bash
dotnet restore
dotnet build
dotnet test
```

Si todavia no existe proyecto de tests, ejecutar al menos:

```bash
dotnet build
```

## Reglas de Desarrollo Diario

1. Mantener cambios pequenos y revisables.
2. No mezclar refactors grandes con cambios funcionales sin motivo.
3. Crear interfaces solo para dependencias que realmente se inyectan o necesitan sustitucion en tests.
4. No introducir paquetes nuevos sin justificar su beneficio.
5. No incorporar autenticacion obligatoria hasta que el producto lo requiera explicitamente.
6. Documentar decisiones que afecten contratos con el portal.
7. Mantener nombres consistentes en ingles tecnico dentro del codigo y documentacion en espanol si corresponde.
8. Mantener la documentacion por controller y servicio como parte obligatoria del Definition of Done.

## Criterio Para Nuevas Funcionalidades

Antes de agregar una nueva funcionalidad, confirmar:

- Que endpoint expone.
- Que request y response necesita.
- Que servicio contiene la regla de negocio.
- Que repositorio o integracion requiere.
- Que errores esperados debe manejar.
- Que impacto tiene en el portal.
- Que verificacion minima cubre el comportamiento.

## Conclusion

La regla base para `ApiService` es mantener controladores delgados, servicios con reglas de negocio claras, repositorios enfocados en persistencia e integraciones aisladas. La API debe evolucionar alrededor del dominio de CambioYa sin acoplarse a detalles visuales del portal ni exponer entidades internas como contrato HTTP.
