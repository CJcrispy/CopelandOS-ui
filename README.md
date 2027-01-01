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
- `npm test` — Run the unit tests
- `npm run format` — Format with Prettier

## Environment

Copy `.env.example` to `.env.local` and set the backend origin:

```
NEXT_PUBLIC_API_URL=http://localhost:8080
```

API requests are sent to `${NEXT_PUBLIC_API_URL}/api/...`. The app fails fast if this variable is missing.

## Deployment (Docker)

Two environments run side by side on one host, behind one shared [Caddy](https://caddyserver.com/) proxy:

| Env  | URL                           | UI port | API port |
| ---- | ----------------------------- | ------- | -------- |
| prod | `https://copelandos.app`      | 3000    | 8080     |
| test | `https://test.copelandos.app` | 3001    | 8081     |

Both names point (Vercel DNS A records) to the server's Tailscale IP, so only devices on the tailnet can reach them.

Caddy sends `/api/*` to the environment's backend and everything else to its UI. The proxy, deploys and monitoring are shared by all apps on the server and live in the private `homelab-infra` repo (`proxy/sites/copelandos.caddy`).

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

- `NEXT_PUBLIC_API_URL` is baked in at build time and must equal that environment's URL. Rebuild after changing it.
- Certificates come from Let's Encrypt via the DNS challenge: Caddy (built with the `caddy-dns/vercel` module) creates the `_acme-challenge` TXT record through the Vercel API using `VERCEL_API_TOKEN`.
- Each environment's URL must match in three places: the site names in `homelab-infra` (proxy), `NEXT_PUBLIC_API_URL` (UI) and `CORS_ALLOWED_ORIGINS` (backend).
- Update an environment: `git pull` in its checkouts, then rerun its `docker compose ... up -d --build`.

### Branches and automatic deploys

- `main` and `test` are protected: changes only land through a pull request (no direct or force pushes, no exceptions).
- Every pull request runs the [UI tests](https://github.com/CJcrispy/copelandos-ui-tests) ([pr-tests.yml](.github/workflows/pr-tests.yml)), which must pass before it can merge. It also needs approval from a code owner ([CODEOWNERS](.github/CODEOWNERS)); repo admins can merge their own without it.
- Merging a PR into `test` deploys https://test.copelandos.app; merging a PR into `main` deploys https://copelandos.app.
- [.github/workflows/deploy.yml](.github/workflows/deploy.yml) asks `homelab-infra` to deploy the pushed commit; its runner on the server rebuilds the environment and fails if the containers don't become healthy. A failed deploy alerts Discord and ntfy and shows in `homelab-infra`'s Actions tab, not here.
- Usual flow: open a PR from a feature branch to `test`, merge it, check the test site, then open a PR from `test` to `main` and merge it with a merge commit (keeps the branches in sync).
