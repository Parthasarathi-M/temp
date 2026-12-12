# Bootstrap

## 2026-12-12 · hadp/per-parthasa-621890-bootstrap/work

- **Key FRs:** 9, in `docs/requirements/key-frs.md`
- **Components:** web (web-ui) in `apps/web`; api (backend-api) in `apps/api`
- **Stacks:** web: frontend-react, feature-folders; api: backend-ts, hexagonal (PostgreSQL via drizzle)
- **Cloud:** GCP project `alpha-dev-80ca`, region `us-central1`
- **Structure:** `apps/web` from `cookbook/code_boilerplate_templates/frontend-react-vite-template`; `apps/api` from `cookbook/code_boilerplate_templates/backend-ts-hex-drizzle-template`; root bun workspace (`apps/*`, `packages/*`), `packages/`, `infra/`
