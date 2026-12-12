# Pers Toto

A personal task manager: sign in, list, add, edit, complete and delete tasks, and set due dates.

## Layout

- `apps/web`: the browser app (React, Vite)
- `apps/api`: the task service (TypeScript, hexagonal, PostgreSQL)
- `packages/`: code shared between apps
- `infra/`: infrastructure as code
- `docs/`: product, requirements and architecture docs

## Build and test

```sh
bun install
(cd apps/web && bun run build && bun run test:unit)
(cd apps/api && bun run check)
```

Each app's README says how to run it.
