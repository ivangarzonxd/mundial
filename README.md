# Mundial 2026

Aplicacion web del Mundial 2026 con area publica y panel de administracion.

## Stack
- Next.js 16 (App Router)
- React 19 + TypeScript
- Prisma + SQLite
- NextAuth (Credentials)
- Tailwind CSS v4
- Zod

## Funcionalidades
- Landing con hero a pantalla completa
- Calendario de partidos
- Grupos y clasificacion con criterios FIFA
- Goleadores
- Buscador y detalle de equipos
- Detalle de partido con timeline de goles y tarjetas por minuto
- Panel admin con login para:
- actualizar marcador y estado de partido
- registrar goles y tarjetas
- asignar equipos cuando hay "Por definir"

## Requisitos
- Node.js 20+
- npm 10+

## Instalacion
```bash
npm install
```

## Variables de entorno
Crear `.env` en la raiz:

```env
DATABASE_URL="file:./prisma/dev.db"
NEXTAUTH_SECRET="cambia-este-secreto-en-produccion"
ADMIN_USUARIO="admin"
ADMIN_PASSWORD="admin123"
```

## Base de datos
Generar cliente Prisma:

```bash
npm run prisma:generate
```

Aplicar migraciones:

```bash
npm run prisma:migrate
```

Cargar seed:

```bash
npm run prisma:seed
```

## Desarrollo
```bash
npm run dev
```

## Calidad de codigo
```bash
npm run lint
npx tsc --noEmit
```

## Scripts
- `npm run dev`: inicia entorno local
- `npm run build`: build de produccion
- `npm run start`: ejecutar build
- `npm run lint`: lint
- `npm run prisma:generate`: generar cliente Prisma
- `npm run prisma:migrate`: ejecutar migracion Prisma
- `npm run prisma:seed`: ejecutar seed

## Estructura principal
- `app/`: rutas y UI
- `app/api/`: endpoints
- `app/admin/`: panel admin
- `lib/`: logica de negocio y utilidades
- `prisma/`: schema, migraciones y seed
- `components/ui/`: componentes UI base
- `public/`: assets estaticos

## Nota sobre documentacion tecnica
El inventario tecnico detallado y plan de mejoras esta en `agent.md`.
