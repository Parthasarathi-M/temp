# Pers Toto

A personal task manager: sign in, keep your own tasks with due dates. See `docs/product/vision.md`.

## Layout

- `apps/web`: React web app (Vite)
- `apps/api`: TypeScript hexagonal backend API (bun, PostgreSQL)
- `packages/`: shared code
- `infra/`: infrastructure as code
- `docs/`: product, requirements and architecture docs

## Build and test

Each app is a bun workspace member and has its own README. From the root: `bun install`.

- web: `cd apps/web && bun run typecheck && bun run build && bun run test:unit`
- api: `cd apps/api && bun run check`
