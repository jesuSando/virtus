# virtus

Gestor personal de ideas y proyectos con priorización dinámica. Cada elemento recibe una puntuación (importancia, interés, dificultad, valor, urgencia y antigüedad) y el tablero Bento ajusta tamaño y orden según esa puntuación. Sin presión: no hay rachas ni notificaciones de incumplimiento.

## Stack

Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind + shadcn/ui · dnd-kit · Prisma 6.10.1 (fijado) · SQLite en local / Turso (libSQL) en producción · Auth.js v5 (credenciales, JWT) · Vitest

## Desarrollo local

```bash
npm install
npx prisma migrate dev          # crea prisma/dev.db
npx tsx --env-file=.env prisma/seed.ts   # crea tu usuario
npm run dev
npm test                        # tests del motor de puntuación
```

`.env` (local):

```env
DATABASE_URL="file:./dev.db"
AUTH_SECRET="..."        # openssl rand -base64 32
SEED_EMAIL="tu@email.com"
SEED_PASSWORD="..."
```

## Producción (Vercel + Turso)

Variables en Vercel: `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN`, `AUTH_SECRET` (distinto al local), `DATABASE_URL=file:./dev.db`.

`.env.turso` (solo en tu máquina, ignorado por git) para los scripts contra la BD remota:

```env
TURSO_DATABASE_URL="libsql://..."
TURSO_AUTH_TOKEN="..."
SEED_EMAIL="..."
SEED_PASSWORD="..."
```

> No pongas las variables `TURSO_*` en `.env`: `npm run dev` escribiría en producción.

## Cambiar el esquema

1. Edita `prisma/schema.prisma`.
2. `npx prisma migrate dev --name descripcion`
3. `npm run db:turso:migrate` (aplica a Turso las migraciones pendientes)
4. `git push` (Vercel despliega solo)

El paso 3 va **antes** del push para que el código nuevo no corra contra un esquema viejo.

Otros scripts: `npm run db:turso:seed` (crear o cambiar la contraseña del usuario en Turso).

## Notas

- La puntuación **no se guarda**: se calcula al leer (`src/lib/scoring`). La antigüedad se actualiza sola, sin cron.
- Los pesos se editan en `/settings` y se guardan en `User.weights` (JSON como texto).
- Con Cache Components, todo componente que lea sesión, BD o la hora debe ir dentro de `<Suspense>` y llamar `await connection()` antes.
- El orden manual del tablero es temporal (se pierde al recargar).
- Prisma está fijado en 6.10.1. Prisma 7 cambia la configuración de adaptadores, así que migrar es una tarea aparte.
- El CLI de Turso no corre en Windows nativo. Usa el dashboard web o los scripts de `scripts/`.

## Pendiente

- Límite de intentos en el login.
- Copias de seguridad de la BD.
- Accesibilidad del arrastre con teclado.