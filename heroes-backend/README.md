# Heroes Backend

API REST para la aplicación de superhéroes. Desarrollada con **NestJS**, expone endpoints para gestionar héroes (CRUD, búsqueda y resumen).

## Requisitos

- Node.js (v18 o superior recomendado)
- npm, pnpm o yarn

## Instalación

```bash
npm install
```

## Variables de entorno

El servidor usa el puerto definido en `PORT` o **3000** por defecto. Opcionalmente puedes crear un archivo `.env`:

```env
PORT=3000
```

## Scripts

| Comando | Descripción |
|--------|-------------|
| `npm run start` | Inicia el servidor |
| `npm run start:dev` | Inicia en modo desarrollo con recarga automática |
| `npm run start:debug` | Inicia en modo debug con watch |
| `npm run start:prod` | Ejecuta la versión compilada (`node dist/main`) |
| `npm run build` | Compila el proyecto |
| `npm run lint` | Ejecuta ESLint |
| `npm run test` | Ejecuta los tests unitarios |
| `npm run test:e2e` | Ejecuta los tests e2e |

## Ejecución

```bash
# Desarrollo
npm run start:dev
```

El servidor estará disponible en **http://localhost:3000**. Todas las rutas están bajo el prefijo `/api`.

## API

Base URL: `http://localhost:3000/api`

### Héroes (`/api/heroes`)

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/heroes` | Lista héroes con paginación |
| `GET` | `/heroes/summary` | Resumen para dashboard |
| `GET` | `/heroes/search` | Búsqueda avanzada (query params) |
| `GET` | `/heroes/:id` | Obtiene un héroe por ID |
| `POST` | `/heroes` | Crea un héroe |
| `PATCH` | `/heroes/:id` | Actualiza un héroe |
| `DELETE` | `/heroes/:id` | Elimina un héroe |

La API usa **CORS** habilitado y **ValidationPipe** global (whitelist, transformación y validación con class-validator).

## Estructura del proyecto

```
src/
├── app.module.ts      # Módulo raíz (Heroes, ServeStatic)
├── main.ts            # Bootstrap de la aplicación
├── common/            # DTOs y utilidades comunes
└── heroes/            # Módulo de héroes (controller, service, DTOs, entities)
```

## Tests

```bash
npm run test        # unitarios
npm run test:e2e    # end-to-end
npm run test:cov    # cobertura
```
