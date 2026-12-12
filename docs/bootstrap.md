# Bootstrap

## 2026-12-12 · hadp/per-parthasa-968006-bootstrap/work

- **Key FRs:** 9, in `docs/requirements/key-frs.md`
- **Components:** web (web-ui) in `apps/web`; api (backend-api) in `apps/api`
- **Stacks:** web: frontend-react, feature-folders; api: backend-ts, hexagonal
- **Cloud:** GCP project `alpha-dev-80ca`, region `us-central1`
- **Structure:** `apps/web` from `frontend-react-vite-template`; `apps/api` from `backend-ts-hex-drizzle-template`; both in the root bun workspace (`package.json`), with `packages/` and `infra/` placeholders
