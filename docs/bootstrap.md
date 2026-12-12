# Bootstrap

## 2026-12-12 · hadp/per-parthasa-453e3d-bootstrap/work

- **Key FRs:** 12 key FRs in `docs/requirements/key-frs.md`
- **Components:** web (web-ui) in `apps/web`; api (backend-api) in `apps/api`
- **Stacks:** web: frontend-react with feature-folders; api: backend-ts with hexagonal
- **Cloud:** project alpha-dev-80ca, region us-central1 (Pulumi state in gs://alpha-dev-80ca-pulumi-state)
- **Structure:** `apps/web` from `cookbook/code_boilerplate_templates/frontend-react-vite-template`; `apps/api` from `cookbook/code_boilerplate_templates/backend-ts-hex-drizzle-template`; root bun workspace over `apps/*` and `packages/*`, with empty `packages/` and `infra/`
