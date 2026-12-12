# Dev deployment

## Run

- Commit: c0066d3bce6673b2d5d22b58c0e199bfc676c43b
- Branch: hadp/per-parthasa-860f10-setup-cd/work
- Run: 48964687798 (https://github.com/Parthasarathi-M/temp/actions/runs/48964687798)
- Conclusion: success (build-api, build-web, deploy-api, deploy-web); the backend deployed before the frontend

## Apps

| App | Deployer | Image | Revision | Url |
| --- | --- | --- | --- | --- |
| api | api-deployer@alpha-dev-80ca.iam.gserviceaccount.com | us-central1-docker.pkg.dev/alpha-dev-80ca/api-dev/api:latest@sha256:4ac16e6aab7d447cf8826ee2bb9368c362f4a84ef1dfda41380564d1f49e071b | api-dev-00029-slc | https://api-dev-m3ocxweahq-uc.a.run.app |
| web | web-deployer@alpha-dev-80ca.iam.gserviceaccount.com | none | 425c712b50be (Hosting release) | https://web-dev-98f76f.web.app |

## Frontend wiring

| Frontend | Backend | Checked url | Status |
| --- | --- | --- | --- |
| web | api | https://web-dev-98f76f.web.app/api/health | 200 |
