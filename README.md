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
