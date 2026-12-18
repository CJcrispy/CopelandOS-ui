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

The app ships as a Docker image (Next.js `standalone` output) behind [Caddy](https://caddyserver.com/), which serves the UI and forwards `/api/*` to the backend on the same origin.

On the server:

```bash
git clone <repo> copelandos-ui && cd copelandos-ui
cp .env.example .env   # then edit: NEXT_PUBLIC_API_URL, SITE_ADDRESS, TLS_MODE, API_UPSTREAM
docker compose up -d --build
```

- `NEXT_PUBLIC_API_URL` is baked in at build time and should equal the site origin (e.g. `https://copelandos.home`). Rebuild after changing it.
- `SITE_ADDRESS` needs to resolve to the server (router/Pi-hole DNS entry, Tailscale MagicDNS, or a real domain).
- With `TLS_MODE=internal`, browsers will warn until you trust Caddy's root CA: `docker compose cp caddy:/data/caddy/pki/authorities/local/root.crt .`

Update: `git pull && docker compose up -d --build`
