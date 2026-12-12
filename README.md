# Pers Toto

A personal task manager: sign in, then view and change your own tasks and their due dates.

- `apps/web`: React web UI
- `apps/api`: backend API (hexagonal, Bun, Drizzle)
- `packages/`: shared code
- `infra/`: infrastructure as code for every environment (each app also holds its Pulumi dev stack in its own `infra/`)
- `docs/`: product, requirements and architecture docs

Build, test and run: `bun install`, then in each app `bun run check` (api) or `bun run build` and `bun run test` (web).
