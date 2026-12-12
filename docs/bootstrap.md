# Bootstrap

## 2026-12-12 · hadp/per-parthasa-860f10-bootstrap/work

- **Key FRs:** 9 key FRs in `docs/requirements/key-frs.md`
- **Components:** api (backend-api) in `apps/api`; web (web-ui) in `apps/web`
- **Stacks:** api: backend-ts, hexagonal; web: frontend-react, feature-folders
- **Cloud:** GCP project `alpha-dev-80ca`, region `us-central1`; Pulumi state in `gs://alpha-dev-80ca-pulumi-state`
- **Structure:** `apps/api` from `cookbook/code_boilerplate_templates/backend-ts-hex-drizzle-template`; `apps/web` from `cookbook/code_boilerplate_templates/frontend-react-vite-template`; root bun workspace over `apps/*` and `packages/*`
