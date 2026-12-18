# CopelandOS UI

Modern frontend foundation for CopelandOS — a personal hub for books, games, recipes, and calendar events.

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **shadcn/ui**
- **Lucide React**
- **TanStack Query**
- **Zustand**
- **React Hook Form + Zod**
- **Axios**
- **next-themes**
- **FullCalendar**
- **ESLint + Prettier**

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Demo Accounts

| Role  | Email                    | Password |
| ----- | ------------------------ | -------- |
| Owner | `owner@copelandos.local` | password |
| User  | `user@copelandos.local`  | password |

The **Users** page is only visible when signed in as an owner.

## Project Structure

Feature-based organization:

```
src/
├── app/                  # Next.js routes (public + authenticated groups)
├── features/             # Feature modules (auth, dashboard, calendar, ui)
├── shared/               # Shared components, lib, types, constants, data
├── components/ui/        # shadcn/ui primitives
└── providers/            # App-wide providers
```

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Production build
- `npm run lint` — Run ESLint
- `npm run format` — Format with Prettier

## Environment

Copy `.env.example` to `.env.local` and set the backend origin:

```
NEXT_PUBLIC_API_URL=http://localhost:8080
```

API requests are sent to `${NEXT_PUBLIC_API_URL}/api/...`. The app fails fast if this variable is missing.

## Deployment (Docker)

Two environments run side by side on one host, behind one shared [Caddy](https://caddyserver.com/) proxy:

| Env  | URL                            | UI port | API port |
| ---- | ------------------------------ | ------- | -------- |
| prod | `https://copelandos.home`      | 3000    | 8080     |
| test | `https://test.copelandos.home` | 3001    | 8081     |

Caddy sends `/api/*` to the environment's backend and everything else to its UI ([deploy/proxy/Caddyfile](deploy/proxy/Caddyfile)).

Server layout (each environment is its own checkout of the UI and backend repos):

```
~/copelandos/
  prod/ui   prod/api
  test/ui   test/api
```

Per environment:

```bash
cd ~/copelandos/<env>/api && cp .env.example .env   # COMPOSE_PROJECT_NAME, PORT, secrets, CORS
docker compose -f docker-compose.prod.yml up -d --build
cd ~/copelandos/<env>/ui && cp .env.example .env    # COMPOSE_PROJECT_NAME, UI_PORT, NEXT_PUBLIC_API_URL
docker compose up -d --build
```

Once per host, start the proxy (from either UI checkout):

```bash
cd ~/copelandos/prod/ui/deploy/proxy && docker compose up -d
```

- `NEXT_PUBLIC_API_URL` is baked in at build time and must equal that environment's URL. Rebuild after changing it.
- Both hostnames need to resolve to the server (router/Pi-hole DNS entry or Tailscale).
- With `TLS_MODE=internal` (default), trust Caddy's root CA on your devices: `docker compose cp caddy:/data/caddy/pki/authorities/local/root.crt .`
- Update an environment: `git pull` in its checkouts, then rerun its `docker compose ... up -d --build`.
