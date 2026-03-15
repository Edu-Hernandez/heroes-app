# Heroes Frontend

Aplicación web para buscar y gestionar superhéroes. Desarrollada con **React 19**, **Vite 7**, **Tailwind CSS 4** y **TanStack Query**.

## Requisitos

- Node.js (v18 o superior recomendado)
- npm, pnpm o yarn

## Instalación

```bash
npm install
```

## Variables de entorno

Crea un archivo `.env` en la raíz del proyecto (o `.env.local`). La variable que usa la app para la API es:

```env
VITE_API_URL=http://localhost:3000/
```

Asegúrate de que la URL apunte al backend (por defecto el backend corre en el puerto 3000 con prefijo `/api`).

## Scripts

| Comando | Descripción |
|--------|-------------|
| `npm run dev` | Inicia el servidor de desarrollo (Vite) |
| `npm run build` | Compila para producción (`tsc` + `vite build`) |
| `npm run preview` | Sirve la build de producción localmente |
| `npm run lint` | Ejecuta ESLint |

## Ejecución

```bash
# Desarrollo
npm run dev
```

La aplicación estará disponible en la URL que indique Vite (por defecto **http://localhost:5173**).

## Tecnologías

- **React 19** + **React Router 7**
- **Vite 7** (build y dev server)
- **Tailwind CSS 4** + **@tailwindcss/vite**
- **TanStack React Query** (datos del servidor y caché)
- **Axios** (peticiones HTTP)
- **Radix UI** + **Lucide React** (componentes e iconos)
- **shadcn** (sistema de componentes)
- TypeScript

## Estructura del proyecto

```
src/
├── main.tsx           # Punto de entrada (HeroApp)
├── index.css          # Estilos globales (Tailwind)
├── components/        # Componentes reutilizables (custom, UI)
└── heroes/            # Módulo de héroes
    ├── actions/       # Acciones (llamadas API, ej. search-heroes)
    ├── components/    # HeroGrid, HeroStats, etc.
    ├── pages/         # Páginas (Search, etc.)
    ├── types/         # Tipos (get-heroes.response, etc.)
    └── ...
```

El alias `@/` está configurado en Vite y apunta a `./src`.

## Build para producción

```bash
npm run build
```

Los artefactos se generan en `dist/`. Para probar la build en local:

```bash
npm run preview
```
