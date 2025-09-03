# ORT Equipamiento — Solo GitHub + Vercel

## 1) Crear el repositorio
- Opción A: **Subir ZIP** a GitHub: https://github.com/new → "Import code" o "Upload files".
- Opción B: `git init && git remote add origin <url> && git add . && git commit -m "init" && git push -u origin main`.

## 2) Vercel (app y base de datos)
1. https://vercel.com/new → Importa tu repo.
2. En el proyecto, **Add Integration → Postgres**. Vercel agregará `DATABASE_URL` automáticamente.
3. En *Settings → Environment Variables* agrega `NEXTAUTH_SECRET` con una cadena larga aleatoria.

## 3) Migrar y seed
En tu PC, con Node:
```bash
# Clona el repo si no lo tienes
git clone <tu-repo> && cd <tu-repo>

# Usa la misma DATABASE_URL de Vercel Postgres para apuntar a producción
export DATABASE_URL="postgresql://...vercel..."
pnpm install
pnpm prisma:gen
pnpm db:deploy
pnpm seed    # crea admin@ort.edu.ar / "cambia-esto"
```

## 4) Probar
- Abre la URL de Vercel: `https://<tu-app>.vercel.app`.
- Login: `admin@ort.edu.ar` / `cambia-esto`.
- Inventario demo en `/inventario`. QR en `/qr`.

## 5) Endpoints
- `GET /api/equipment` — lista equipos.
- `POST /api/equipment` — crea equipo (JSON).
- `GET /api/reservations` — lista reservas.
- `POST /api/reservations` — crea reserva (JSON).
- `POST /api/reservations/:id/approve` — aprueba.
- `POST /api/reservations/:id/checkout` — retira.
- `POST /api/reservations/:id/checkin` — devuelve.

## 6) Notas
- Middleware obliga login para toda la app. Página de login en `/login`.
- Usuarios nuevos: crear registros en `User` con `passwordHash` encriptado (en futuros cambios, UI de administración).
- Siguientes pasos: UI completa, roles por pantalla, reports, Calendar real.