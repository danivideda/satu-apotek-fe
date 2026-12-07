# satu-apotek-fe

Frontend for **Satu Apotek** — a cost-efficient multi-tenant pharmacy SaaS built for independent pharmacies in Indonesia.

Owners manage multiple pharmacies from one dashboard. Pharmacy staff connect with a code and work inside their own workspace (products, sales, and more).

Built with **TanStack Router + Query**, React 19, Vite, Tailwind CSS 4, and Zod.

## Screenshots

<table>
  <tr>
    <td align="center">
      <strong>Landing (Light)</strong><br>
      <img src="https://raw.githubusercontent.com/fadhln/satu-apotek-fe/6d99e76429e53ef1dfae51527e34b11db832636b/landing-light.png" alt="Landing Light" width="400">
    </td>
    <td align="center">
      <strong>Landing (Dark)</strong><br>
      <img src="https://raw.githubusercontent.com/fadhln/satu-apotek-fe/6d99e76429e53ef1dfae51527e34b11db832636b/landing-dark.png" alt="Landing Dark" width="400">
    </td>
  </tr>
  <tr>
    <td align="center">
      <strong>Owner Login</strong><br>
      <img src="https://raw.githubusercontent.com/fadhln/satu-apotek-fe/6d99e76429e53ef1dfae51527e34b11db832636b/login-light.png" alt="Owner Login Light" width="400">
    </td>
    <td align="center">
      <strong>Pharmacy Connect</strong><br>
      <img src="https://raw.githubusercontent.com/fadhln/satu-apotek-fe/6d99e76429e53ef1dfae51527e34b11db832636b/connect-dark.png" alt="Pharmacy Connect Dark" width="400">
    </td>
  </tr>
</table>

> Screenshots from the design exploration (shadcn/ui preset). Source: [PR #13 comment](https://github.com/danivideda/satu-apotek-fe/pull/13#issuecomment-7432787042).

## Tech Stack

| Layer | Choice |
|-------|--------|
| Framework | React 19 |
| Routing | [TanStack Router](https://tanstack.com/router) (file-based) |
| Data fetching | [TanStack Query](https://tanstack.com/query) |
| Forms | TanStack Form + Zod |
| Build tool | Vite 8 |
| Styling | Tailwind CSS 4 + Radix UI |
| Validation | Zod |
| Language | TypeScript |
| Lint / Format | Biome |

## Prerequisites

- **Node.js** 20+
- **npm** or **pnpm**

Optional:
- Backend ([`satu-apotek-be`](https://github.com/danivideda/satu-apotek-be)) running on `http://localhost:8080`

## Quick Start

```bash
# 1. Clone
git clone https://github.com/danivideda/satu-apotek-fe.git
cd satu-apotek-fe
git checkout rewrite   # or the branch you want

# 2. Install dependencies
npm install

# 3. Environment
cp .env.example .env
# Edit VITE_API_URL if needed

# 4. Start development server
npm run dev
```

App runs at `http://localhost:3000` by default.

## Environment Variables

| Variable | Purpose | Example (local) |
|----------|---------|-----------------|
| `VITE_API_URL` | Backend API base URL | `http://localhost:8080/v1` |

Copy `.env.example` → `.env` (gitignored).

## Available Scripts

```bash
npm run dev        # Development server (port 3000)
npm run build      # Production build
npm run preview    # Preview production build
npm run typecheck  # TypeScript check
npm run lint       # Biome lint
npm run format     # Biome format
npm run test       # Vitest
```

## Project Structure (high level)

```
src/
├── components/     # Shared UI + layout
├── features/       # Domain features (auth, owner, pharmacy, products)
├── lib/            # api-client, query-client, theme, utils
├── routes/         # File-based TanStack Router routes
│   ├── _public/    # Login / register
│   ├── owner/      # Owner dashboard (protected)
│   └── app/        # Pharmacy workspace (connect → landing → dashboard)
└── ...
```

For architecture details (auth model, guards, data-fetching conventions, etc.) see **[ARCHITECTURE.md](./ARCHITECTURE.md)**.

## Notes

- Auth uses session cookies + CSRF (`credentials: 'include'`).
- Backend CORS must allow `http://localhost:3000`.
- Three auth contexts: **Owner**, **Pharmacy** (connected via code), and **User** (staff inside a pharmacy).

## Related

- Backend: https://github.com/danivideda/satu-apotek-be
- Architecture: [ARCHITECTURE.md](./ARCHITECTURE.md)
