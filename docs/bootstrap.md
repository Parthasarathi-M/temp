# Bootstrap

## 2026-12-10 · hadp/per-parthasa-cc0c0a-bootstrap/work

- **Key FRs:** 19 in `docs/requirements/key-frs.md`
- **Components:** web (web-ui) in `apps/web`; api (backend-api) in `apps/api`
- **Stacks:** web: frontend-react with feature-folders; api: backend-ts with hexagonal
- **Cloud:** project `alpha-dev-80ca`, region `us-central1`
- **Structure:** `apps/web` from `cookbook/code_boilerplate_templates/frontend-react-vite-template`; `apps/api` from `cookbook/code_boilerplate_templates/backend-ts-hex-drizzle-template`; both in the root bun workspace (`package.json`), with empty `packages/` and `infra/`. Dependencies could not be installed here (no registry access), so build and tests were not run.
