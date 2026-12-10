# Bootstrap

## 2026-12-10 · hadp/per-parthasa-c69c02-bootstrap/work

- **Key FRs:** 18 key FRs in `docs/requirements/key-frs.md`
- **Components:** web (web-ui) in `apps/web`; api (backend-api) in `apps/api`
- **Stacks:** web: frontend-react, feature-folders (TypeScript, React 19, Vite, Vitest); api: backend-ts, hexagonal (TypeScript, bun, Drizzle)
- **Cloud:** GCP project `alpha-dev-80ca`, region `us-central1` (dev); Pulumi state in `gs://alpha-dev-80ca-pulumi-state`
- **Structure:** monorepo with `apps/`, `packages/`, `infra/`, `docs/` and a root bun workspace; `apps/web` from `cookbook/code_boilerplate_templates/frontend-react-vite-template`; `apps/api` from `cookbook/code_boilerplate_templates/backend-ts-hex-drizzle-template`
