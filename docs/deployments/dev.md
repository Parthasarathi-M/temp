# Dev deployment

## Run

- Commit: e5bb6fae8948ea7a5e4e096d23186dfb7dc59a3a
- Branch: hadp/per-parthasa-c69c02-setup-cd/work
- Run id: 48612769827
- Run url: https://github.com/Parthasarathi-M/temp/actions/runs/48612769827
- Conclusion: success (build-api, build-web, deploy-api, deploy-web; the backend deployed first)

## Apps

| App | Deployer | Image | Revision | Url |
| --- | --- | --- | --- | --- |
| api | api-deployer@alpha-dev-80ca.iam.gserviceaccount.com | us-central1-docker.pkg.dev/alpha-dev-80ca/api-dev/api:latest@sha256:53ffdd805473c14cd7bddbc7206d154f70d787119e9b8e305272f6b8b269d63e | api-dev-00020-cq5 | https://api-dev-m3ocxweahq-uc.a.run.app |
| web | web-deployer@alpha-dev-80ca.iam.gserviceaccount.com | none | 425c712b50be (Hosting release) | https://web-dev-98f76f.web.app |

## Frontend to backend

| Frontend | Backend | Checked url | Status |
| --- | --- | --- | --- |
| web | api | https://web-dev-98f76f.web.app/api/health | 200 |
