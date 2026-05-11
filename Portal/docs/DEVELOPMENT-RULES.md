# Development Rules - CambioYa

Este documento define las reglas de desarrollo para CambioYa, un portal de cotizacion de moneda. La base del proyecto es React con Vite y TypeScript, organizada con una arquitectura orientada a features.

## Objetivo

- Mantener el codigo modular, facil de escalar y facil de revisar.
- Separar claramente codigo global, features y pantallas legacy o transicionales.
- Usar TypeScript estricto como contrato principal entre modulos.
- Evitar que componentes visuales acumulen reglas de negocio, llamadas HTTP o estado complejo.

## Stack Actual

- React 19.
- Vite con `@vitejs/plugin-react-swc`.
- Node.js 22.
- TypeScript en modo `strict`.
- React Router.
- TanStack React Query v5.
- Zustand para estado cliente.
- Axios para HTTP.
- Tailwind CSS y componentes UI estilo shadcn/Radix.
- Lucide React para iconos.

## Comandos Para Levantar el Proyecto

Desde la raiz del repositorio:

```bash
cd Portal
npm install
npm run dev
```

El portal queda disponible por defecto en la URL que informe Vite, normalmente `http://localhost:5173`.

Para levantar una build local de produccion:

```bash
cd Portal
npm run build
npm run preview
```

El portal consume la API desde `VITE_API_BASE_URL`. Para desarrollo local, usar como referencia `.env.example`:

```bash
VITE_API_BASE_URL=http://localhost:5281/api
```

## Estructura Objetivo de Carpetas

```text
src/
|-- app/                     # Bootstrap de la app: providers, router root y setup global
|-- assets/                  # Imagenes, iconos y recursos estaticos globales
|-- components/              # Componentes UI globales y reutilizables
|   |-- ui/                  # Primitivas UI estilo shadcn/Radix
|   |-- form/                # Wrappers genericos de formularios
|   |-- shared/              # Componentes compartidos de negocio, si aplican
|   `-- theme/               # Theme provider y controles de tema
|-- config/                  # Configuracion global tipada
|-- features/                # Modulos funcionales autocontenidos
|   `-- feature-name/
|       |-- api/             # React Query hooks y llamadas remotas de la feature
|       |-- components/      # Componentes visuales internos
|       |-- containers/      # Pantallas/composiciones conectadas a hooks/api
|       |-- hooks/           # Hooks internos de la feature
|       |-- store/           # Zustand local de la feature, si hace falta
|       |-- types/           # Tipos internos
|       |-- utils/           # Funciones puras internas
|       |-- routes.tsx       # Rutas propias si la feature expone rutas
|       `-- index.ts         # API publica de la feature
|-- hooks/                   # Hooks genericos globales
|-- layouts/                 # Layouts de aplicacion
|-- lib/                     # Clientes e integraciones base
|-- pages/                   # Paginas legacy o transicionales; no debe crecer
|-- routes/                  # Composicion final de rutas
|-- stores/                  # Estado global con Zustand
|-- styles/                  # Estilos globales adicionales
|-- types/                   # Tipos globales realmente compartidos
|-- utils/                   # Utilidades globales puras
|-- main.tsx
`-- index.css
```

La estructura actual puede tener carpetas legacy mientras se migra. La estructura de arriba es la referencia para codigo nuevo y refactors planificados.

## Reglas de Arquitectura

1. `features/` es el centro de la arquitectura. Las nuevas funcionalidades principales deben vivir en `src/features/<feature>`.
2. El nombre de una feature debe estar en singular cuando represente un dominio (`currency`, `quote`, `rate`).
3. Una feature debe exponer solo su API publica desde `features/<feature>/index.ts`.
4. Codigo externo a la feature debe importar desde el `index.ts` de la feature, no desde archivos internos.
5. Una feature no debe depender directamente de otra feature. Si dos features necesitan compartir algo, moverlo a `components`, `hooks`, `lib`, `stores`, `types` o `utils`, segun corresponda.
6. `pages/` se considera una zona legacy o transicional. Para funcionalidades nuevas, usar `features/`.
7. `components/` contiene componentes reutilizables globales. Los componentes exclusivos de una feature deben vivir dentro de esa feature.
8. `lib/` no debe contener logica de negocio de features. Solo infraestructura compartida.
9. `routes/` compone rutas, layouts y exports publicos de features; no implementa reglas de negocio.

## Convenciones Dentro de una Feature

Usar estas carpetas cuando apliquen:

- `components/`: UI declarativa exclusiva de la feature.
- `containers/`: pantallas o componentes que conectan hooks, servicios y UI.
- `hooks/`: hooks propios de la feature.
- `api/`: hooks de React Query cuando la feature consume datos remotos con queries o mutations.
- `services/`: clientes, adaptadores o integraciones especificas de la feature.
- `store/`: estado local complejo de la feature con Zustand.
- `types/`: tipos e interfaces internos de la feature.
- `utils/`: funciones puras internas de la feature.
- `routes.tsx`: rutas propias de la feature, si corresponde.
- `index.ts`: punto de entrada publico.

No es obligatorio crear todas las carpetas. Crear solo las necesarias.

## Documentacion de Features

La carpeta `docs/` tambien contiene la documentacion funcional y tecnica de cada feature.

Convencion recomendada:

```text
docs/
|-- DEVELOPMENT-RULES.md
`-- features/
    `-- feature-name.md
```

Cada feature relevante debe tener su documento en `docs/features/<feature>.md`.

Contenido minimo recomendado:

- Proposito de la feature.
- Rutas o pantallas que expone.
- API publica exportada desde `src/features/<feature>/index.ts`.
- Estructura interna de la feature.
- Datos remotos que consume o modifica.
- Estado local/global que utiliza.
- Reglas de negocio importantes.
- Permisos o requisitos de acceso, si aplica.
- Pendientes conocidos o decisiones tecnicas relevantes.

La documentacion no reemplaza al codigo como fuente de verdad, pero debe explicar el contexto necesario para mantener la feature sin tener que recorrer toda la aplicacion.

Ejemplo de import correcto desde fuera de una feature:

```ts
import { QuotePage } from "@/features/quote";
```

Ejemplo de import incorrecto desde fuera de una feature:

```ts
import { QuotePage } from "@/features/quote/containers/QuotePage";
```

## Estado Global vs Local

- Estado global real: `src/stores`.
- Estado de feature: `features/<feature>/store` o hooks propios.
- Estado efimero de UI: `useState`, `useReducer` o hooks locales.
- No usar React Context no tipado para estado de negocio.
- Evitar duplicar datos remotos en Zustand si React Query ya los administra.

## Datos Remotos y React Query

1. Usar `useQuery` para lecturas y `useMutation` para escrituras.
2. Ubicar hooks de datos en `features/<feature>/api/` cuando pertenecen a una feature.
3. Usar nombres descriptivos: `useCurrencyList`, `useExchangeRate`, `useCreateQuote`.
4. En TanStack Query v5, usar `gcTime` en vez de `cacheTime`.
5. Definir `staleTime`, `gcTime`, `enabled` y `refetchOnWindowFocus` de forma explicita cuando el comportamiento importe.
6. Invalidar cache con `queryClient.invalidateQueries` despues de mutations que cambian datos leidos.
7. Manejar estados de carga y error desde los hooks. Los componentes no deben envolver llamadas HTTP en `try/catch`.
8. Evitar over-fetching: usar parametros estables, `enabled` y query keys especificas.

## HTTP y Configuracion

- La configuracion global debe vivir en `src/config`.
- Clientes base e integraciones compartidas deben vivir en `src/lib`.
- Axios debe centralizar interceptores, base URL y manejo comun de errores en `src/lib/axios.ts` o equivalente.
- No asumir control de acceso obligatorio para el portal.
- Si en el futuro se agregan requisitos de acceso, deben documentarse e implementarse como una feature explicita, sin acoplar componentes visuales ni clientes HTTP a un proveedor concreto.
- No leer variables de entorno directamente desde componentes. Exponerlas mediante configuracion tipada.

## TypeScript

1. Mantener `"strict": true`.
2. Evitar `any`. Usar tipos especificos, generics o `unknown` con narrowing.
3. No ignorar errores de TypeScript antes de merge.
4. Definir tipos cerca del dominio que los usa.
5. Usar `import type` para imports que solo son tipos.
6. Validar datos externos en runtime cuando el contrato no sea confiable. Zod es una opcion valida si se incorpora.
7. No usar casts para ocultar problemas de modelado. Si un cast es necesario, debe quedar localizado y justificado.

## Componentes y UI

- Los componentes visuales deben recibir datos y callbacks por props.
- No poner llamadas HTTP ni reglas de negocio en componentes UI globales.
- Reutilizar `src/components/ui` antes de crear una primitiva nueva.
- Usar `lucide-react` para iconos cuando exista un icono equivalente.
- Mantener formularios tipados y validar cerca del submit o del schema correspondiente.
- Los textos visibles deben ser claros y consistentes con el dominio de cotizacion de moneda.

## Rutas y Code Splitting

1. Las rutas se componen desde `src/routes`.
2. Preferir lazy loading para pantallas grandes o features completas.
3. Cada feature puede exponer rutas, paginas o componentes desde su `index.ts` publico.
4. Los layouts compartidos viven en `src/layouts`.
5. Mantener las rutas libres de logica de negocio.

## Vite y Assets

- Mantener el alias `@/*` apuntando a `src/*`.
- Importar codigo con aliases cuando mejore la legibilidad.
- Importar assets estaticos de forma compatible con Vite.
- Verificar produccion con `npm run build`.
- Evitar configuraciones de build complejas hasta que haya una necesidad medida.

## Testing y Verificacion

- Para cambios de comportamiento, agregar tests minimos cerca de la feature o en `tests/features/<feature>`.
- Antes de merge, ejecutar al menos:

```bash
npm run lint
npm run build
```

- Si se agrega un script de test o format, documentarlo aqui y usarlo en la verificacion previa al merge.

## Reglas de Desarrollo Diario

1. Mantener cambios pequenos y revisables.
2. No mezclar refactors grandes con cambios funcionales sin motivo.
3. Reusar componentes, hooks y utilidades existentes antes de crear nuevas abstracciones.
4. No introducir dependencias nuevas sin justificar el beneficio.
5. Usar conventional commits cuando se preparen commits.
6. Las PR deben explicar el cambio, el alcance y la verificacion realizada.
7. Documentar decisiones de arquitectura cuando afecten a mas de una feature.

## Criterio Para Nuevas Features

Antes de crear una feature nueva, confirmar:

- Cual es el dominio funcional.
- Que rutas o pantallas expone.
- Que datos remotos consume o modifica.
- Que estado necesita y si es local, global o remoto.
- Que componentes pueden ser globales y cuales deben quedar internos.
- Que tests minimos cubren el comportamiento principal.

## Conclusion

La regla base es mantener features autocontenidas con una API publica clara, y mover a capas globales solo lo que realmente se comparte. El proyecto debe evolucionar desde la estructura actual sin romper compatibilidad, pero las nuevas funcionalidades deben seguir este documento como referencia.
