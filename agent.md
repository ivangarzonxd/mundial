# Proyecto Web Mundial 2026 (Estado Real)

## 1) Estado actual
Este documento refleja el estado real del proyecto en esta fecha, tras múltiples iteraciones funcionales y de UI.

Resumen:
- Stack actual: Next.js 16 (App Router), React 19, TypeScript, Prisma 6, SQLite, NextAuth 4, Tailwind 4, Zod.
- Dos áreas funcionales:
- Cliente público (landing, calendario, grupos, equipos, goleadores, detalle de partido).
- Admin privado (login, listado partidos, edición de resultado, eventos y asignación de equipos en fase final).
- Clasificación de grupos implementada con criterios FIFA y desempate avanzado (incluye fair play y ranking FIFA como criterio final).
- Diseño visual renovado (hero full-screen, layout ancho, tablas más legibles, footer completo).

## 2) Tecnologías y versiones reales
- Next.js: 16.2.0
- React: 19.2.4
- TypeScript: ^5
- Prisma ORM y cliente: 6.19.0
- DB: SQLite (`prisma/dev.db`)
- Auth: NextAuth 4.24.11 (Credentials)
- Validación: Zod 3.24.2
- Estilos: Tailwind CSS v4 + CSS global con variables de diseño
- Componentes UI base: `components/ui` (Badge, Card, Separator)

## 3) Estructura funcional y para qué sirve cada archivo

### 3.1 Raíz y configuración
- `package.json`: scripts de desarrollo/build/lint + scripts Prisma.
- `package-lock.json`: lockfile npm.
- `tsconfig.json`: configuración TS + alias `@/*`.
- `next.config.ts`: config Next (actualmente sin customizaciones).
- `eslint.config.mjs`: configuración ESLint con presets Next core-web-vitals + TypeScript.
- `postcss.config.mjs`: integración PostCSS/Tailwind.
- `next-env.d.ts`: tipos automáticos de Next.
- `.gitignore`: ignorados de git.
- `README.md`: actualmente genérico de create-next-app (pendiente de actualizar).
- `AGENTS.md`: reglas de agente (nota: referencia histórica a Next 14, desalineada con versión real).
- `CLAUDE.md`: referencia a `AGENTS.md`.
- `agent.md`: este documento técnico del estado real.

### 3.2 Prisma y datos
- `prisma/schema.prisma`: modelos `Equipo`, `Jugador`, `Partido`, `Gol`, `Tarjeta`, `Grupo` y enums `TarjetaTipo`, `EstadoPartido`.
- `prisma/seed.js`: siembra de datos reales base (equipos/jugadores/partidos).
- `prisma/migrations/migration_lock.toml`: lock de migraciones Prisma.
- `prisma/migrations/20260319162136_init/migration.sql`: esquema inicial.
- `prisma/migrations/20260319184829_estado_resultado_partido/migration.sql`: añade estado/resultado partido.
- `prisma/migrations/20260319192914_minuto_eventos_timeline/migration.sql`: añade minuto en `Gol` y `Tarjeta`.
- `prisma/dev.db`: base SQLite local.

### 3.3 Librerías (`lib`)
- `lib/prisma.ts`: singleton `PrismaClient` para evitar múltiples instancias en desarrollo.
- `lib/http.ts`: helpers HTTP (`respuestaOk`, `respuestaError`).
- `lib/autenticacion.ts`: configuración NextAuth + helper `exigirAdmin` + verificación de sesión admin.
- `lib/validaciones.ts`: esquemas Zod para ids, resultados, eventos y actualización de equipos.
- `lib/fechas.ts`: formato de fecha/hora en `Europe/Madrid`.
- `lib/clasificacion.ts`: cálculo de clasificación por grupo + desempates FIFA + mejores terceros.
- `lib/fase-final.ts`: generación de llaves eliminatorias (partidos 73 a 104) con sugerencias.
- `lib/utils.ts`: helper `cn` para componer clases CSS.

### 3.4 UI base (`components/ui`)
- `components/ui/card.tsx`: `Card`, `CardHeader`, `CardTitle`, `CardContent`.
- `components/ui/badge.tsx`: `Badge`.
- `components/ui/separator.tsx`: `Separator`.

### 3.5 App Router: cliente público
- `app/layout.tsx`: layout global, inyecta navegación superior y pie de página.
- `app/globals.css`: variables, clases de layout (`contenedor-ancho`), estilos de paneles y base visual.
- `app/page.tsx`: landing con hero full-screen y CTA principales.
- `app/_componentes/navegacion-publica.tsx`: cabecera sticky de navegación pública.
- `app/_componentes/pie-pagina-publico.tsx`: footer con navegación, legal, redes y acceso admin.

- `app/calendario/page.tsx`: listado completo de partidos, marcador y metadatos (fecha/hora/ciudad).
- `app/calendario/loading.tsx`: skeleton de carga para calendario.

- `app/grupos/page.tsx`: página de clasificación por grupos.
- `app/grupos/loading.tsx`: skeleton de carga para grupos.
- `app/grupos/_componentes/tabla-clasificaciones-grupos.tsx`: componente cliente que consume APIs y pinta tablas completas.

- `app/equipos/page.tsx`: lista de equipos (sin “Por definir”) y buscador.
- `app/equipos/_componentes/buscador-equipos.tsx`: buscador cliente por nombre/código/grupo.
- `app/equipos/[id]/page.tsx`: ficha completa de selección (cabecera, plantilla y partidos).
- `app/equipos/[id]/loading.tsx`: skeleton de detalle de equipo.

- `app/goleadores/page.tsx`: ranking agregado de goleadores.
- `app/goleadores/loading.tsx`: skeleton de goleadores.

- `app/partidos/[id]/page.tsx`: detalle público de partido con timeline de goles/tarjetas por minuto.
- `app/partidos/[id]/loading.tsx`: skeleton de detalle de partido.

### 3.6 App Router: admin
- `app/admin/page.tsx`: redirección a `/admin/partidos`.
- `app/admin/login/page.tsx`: acceso admin (si ya hay sesión admin, redirige).
- `app/admin/partidos/page.tsx`: listado admin de partidos con edición rápida de marcador/estado.
- `app/admin/partidos/[id]/page.tsx`: detalle admin de partido con panel completo.

- `app/admin/_componentes/barra-admin.tsx`: header admin y cierre de sesión.
- `app/admin/_componentes/formulario-login-admin.tsx`: formulario cliente de login con `signIn`.
- `app/admin/_componentes/tabla-partidos-admin.tsx`: tarjetas de partidos admin + enlace a detalle.
- `app/admin/_componentes/editor-resultado.tsx`: form reutilizable para editar marcador/estado.
- `app/admin/_componentes/panel-detalle-partido.tsx`: panel completo (resultado + eventos + asignación de equipos + listados de eventos registrados).

### 3.7 API Routes (`app/api`)
- `app/api/auth/[...nextauth]/route.ts`: handlers GET/POST de NextAuth.
- `app/api/partidos/route.ts`: GET de partidos con relaciones.
- `app/api/partidos/[id]/route.ts`: GET de detalle de partido.
- `app/api/partidos/[id]/resultado/route.ts`: PATCH protegido para actualizar marcador/estado.
- `app/api/partidos/[id]/equipos/route.ts`: PATCH protegido para asignar equipos local/visitante.
- `app/api/eventos/gol/route.ts`: POST protegido para crear goles.
- `app/api/eventos/tarjeta/route.ts`: POST protegido para crear tarjetas.
- `app/api/grupos/route.ts`: GET de grupos con equipos.
- `app/api/grupos/[id]/clasificacion/route.ts`: GET de clasificación FIFA por grupo.
- `app/api/fase-final/route.ts`: GET de llaves de fase final.

### 3.8 Assets públicos
- `public/mundial.webp`: imagen hero actualmente usada.
- `public/file.svg`, `public/globe.svg`, `public/next.svg`, `public/vercel.svg`, `public/window.svg`: eliminados por no uso.

## 4) Mapa de rutas y funcionalidades

### 4.1 Público
- `/`: portada hero.
- `/calendario`: calendario completo.
- `/grupos`: tablas por grupo.
- `/equipos`: buscador/listado de equipos.
- `/equipos/[id]`: detalle de equipo.
- `/goleadores`: ranking de goleadores.
- `/partidos/[id]`: detalle de partido + timeline.

### 4.2 Admin
- `/admin/login`: login por credenciales.
- `/admin/partidos`: listado editable.
- `/admin/partidos/[id]`: edición avanzada del partido.

## 5) Endpoints API actuales

Públicos:
- `GET /api/partidos`
- `GET /api/partidos/[id]`
- `GET /api/grupos`
- `GET /api/grupos/[id]/clasificacion`
- `GET /api/fase-final`

Protegidos por sesión admin:
- `PATCH /api/partidos/[id]/resultado`
- `PATCH /api/partidos/[id]/equipos`
- `POST /api/eventos/gol`
- `POST /api/eventos/tarjeta`

Auth:
- `GET/POST /api/auth/[...nextauth]`

## 6) Implementaciones ya realizadas
- Autenticación admin completa con NextAuth Credentials.
- CRUD operacional para resultado y eventos de partido.
- Asignación de equipos “Por definir” en fase final desde admin.
- Cálculo de clasificación FIFA con desempates avanzados y mejores terceros.
- Generación de estructura de fase final (partidos oficiales 73-104).
- Timeline público de partido con minuto de gol/tarjeta y distinción por equipo.
- Formateo de fechas/horas en España.
- Rediseño visual integral de cliente y admin.

## 7) Limpieza de no usados realizada
Eliminado en esta actualización:
- `public/file.svg`
- `public/globe.svg`
- `public/next.svg`
- `public/vercel.svg`
- `public/window.svg`
- `tsconfig.tsbuildinfo` (artefacto generado)

## 8) Deuda técnica y plan de mejoras

### P0 (prioridad alta)
- Endurecer seguridad de credenciales admin:
- eliminar defaults inseguros (`admin` / `admin123`) en producción.
- validación obligatoria de `ADMIN_USUARIO`, `ADMIN_PASSWORD`, `NEXTAUTH_SECRET`.
- Añadir manejo de errores y `error.tsx` por segmento clave (`grupos`, `calendario`, `equipos`).
- Sustituir `as unknown as` innecesarios por tipos Prisma inferidos o `satisfies`.

### P1 (prioridad media)
- Actualizar `README.md` real del proyecto (setup, env vars, prisma, seed, scripts, rutas).
- Documentar despliegue y estrategia de datos (seed, migraciones, backup sqlite).
- Añadir test mínimo:
- unitarios para `lib/clasificacion.ts`.
- integración para APIs críticas (`resultado`, `eventos`, `clasificacion`).
- Mejorar fallback visual cuando falte imagen/bandera de equipo.

### P2 (mejora continua)
- Auditoría y logging de acciones admin (quién editó y cuándo).
- Opcional: paginación o virtualización en vistas largas.
- Opcional: migrar auth a usuarios persistidos con hash + roles.
- Refinar accesibilidad (focus states, contraste y navegación teclado en toda la app).

## 9) Desalineaciones detectadas
- Documento histórico y reglas antiguas mencionaban Next 14.
- Estado real del proyecto: Next 16.2.0.

## 10) Nota operativa
Cuando se haga un cambio funcional o de arquitectura:
- actualizar este `agent.md` en la misma PR/commit.
- registrar en este documento: archivos afectados, endpoints nuevos y cambios de comportamiento.