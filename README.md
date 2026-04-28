# github-pages-playground

A monorepo for testing a CI/CD pipeline that builds two static sites and deploys each to its own GitHub Pages repository under a custom domain.

## Overview

```
github-pages-playground/  (source — this repo)
        ↓ manual CI trigger
apps/docs/out/  →  azziti/docs-pages  →  docs.lumio.dev
apps/api/out/   →  azziti/api-pages   →  api.lumio.dev
```

Source code lives here. Build output is pushed to the two target repos by the CI pipeline and never committed to this repo.

## Apps

| App | Location | Dev port | Live URL |
|---|---|---|---|
| Docs site | `apps/docs/` | 3000 | `docs.lumio.dev` |
| API reference | `apps/api/` | 3001 | `api.lumio.dev` |

Both are Next.js apps with `output: "export"` — fully static, no server required.

## Project structure

```
.
├── apps/
│   ├── docs/
│   │   ├── app/
│   │   │   ├── layout.tsx
│   │   │   ├── globals.css
│   │   │   ├── page.tsx
│   │   │   └── guides/page.tsx
│   │   ├── components/Header.tsx
│   │   ├── next.config.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   └── api/
│       ├── app/
│       │   ├── layout.tsx
│       │   ├── globals.css
│       │   ├── page.tsx
│       │   └── reference/page.tsx
│       ├── components/Header.tsx
│       ├── next.config.ts
│       ├── package.json
│       └── tsconfig.json
├── .github/
│   └── workflows/
│       └── ci.yml
├── .gitignore
├── package.json       (workspace root)
├── README.md
└── DEPLOY.md
```

## Local development

```bash
# Install all dependencies (one command for both apps)
npm install

# Run docs site → http://localhost:3000
npm run dev:docs

# Run API site → http://localhost:3001
npm run dev:api
```

## Build

```bash
# Build both apps
npm run build

# Build individually
npm run build:docs
npm run build:api
```

Output lands in `apps/docs/out/` and `apps/api/out/`. These folders are gitignored.

## CI/CD

The pipeline at `.github/workflows/ci.yml` is triggered **manually** from the Actions tab — it does not run on push.

Steps:
1. Install dependencies
2. Build `apps/docs` → upload as `docs-out` artifact
3. Build `apps/api` → upload as `api-out` artifact
4. Deploy `docs-out` to `azziti/docs-pages` → serves `docs.lumio.dev`
5. Deploy `api-out` to `azziti/api-pages` → serves `api.lumio.dev`

Steps 4 and 5 run in parallel.

See [DEPLOY.md](DEPLOY.md) for the full setup guide.
