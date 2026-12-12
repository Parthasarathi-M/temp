# Bootstrap

## 2026-12-12 · hadp/per-parthasa-d334c2-bootstrap/work

- **Key FRs:** 11 in `docs/requirements/key-frs.md`
- **Components:**
  - web: web-ui, `apps/web`
  - api: backend-api, `apps/api`
- **Stacks:**
  - web: frontend-react (feature-folders)
  - api: backend-ts (hexagonal)
- **Cloud:** project `alpha-dev-80ca`, region `us-central1` (gcp)
- **Structure:** `apps/web` from `cookbook/code_boilerplate_templates/frontend-react-vite-template`; `apps/api` from `cookbook/code_boilerplate_templates/backend-ts-hex-drizzle-template`; root bun workspace over `apps/*` and `packages/*`, plus `packages/`, `infra/` and `docs/`
