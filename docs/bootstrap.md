# Bootstrap

## 2026-12-12 · hadp/per-parthasa-150e39-bootstrap/work

- **Key FRs:** 14 in `docs/requirements/key-frs.md`
- **Components:** web (web-ui) in `apps/web`; api (backend-api) in `apps/api`
- **Stacks:** web: frontend-react, feature-folders, TypeScript, React 19, Vite, bun; api: backend-ts, hexagonal, TypeScript on bun, PostgreSQL with drizzle
- **Cloud:** project `alpha-dev-80ca`, region `us-central1`
- **Structure:** `apps/web` from `cookbook/code_boilerplate_templates/frontend-react-vite-template`; `apps/api` from `cookbook/code_boilerplate_templates/backend-ts-hex-drizzle-template`; both in the root bun workspace, with `packages/` and `infra/` for shared code and infrastructure
