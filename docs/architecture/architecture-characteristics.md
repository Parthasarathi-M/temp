# Architecture characteristics

Product: Pers Toto, a basic single-user todo list. Scope: iteration 0.
Target environment: GCP project `alpha-dev-80ca`, region `us-central1`.

Each characteristic has a measurable target, a way to check it, and the FRs it comes from.

| Id | Characteristic | Target | Check | FRs |
|----|----------------|--------|-------|-----|
| AC-1 | Security: access control | 100% of task requests without a valid sign-in are refused (no task data returned); 100% of requests for another user's task are refused and leave it unchanged. | Automated test with two users and one anonymous caller, run on every build. | FR-11, FR-12, FR-13, FR-14 |
| AC-2 | Security: secrets and transport | 0 secrets in the repository; 100% of traffic over HTTPS. | Secret scan on every commit; request over plain HTTP is refused or redirected. | FR-11, FR-12 |
| AC-3 | Performance: responsiveness | 95th percentile of task add, edit, complete and delete requests is at most 500 ms, and of list load at most 1 s, at up to 100 tasks per user. | Load check against the dev environment; read the p95 from request logs. | FR-1 to FR-10 |
| AC-4 | Durability | A task change that was confirmed to the user is still there after a page reload and after a service restart (0 confirmed changes lost). | Automated test: change, reload and restart, then read the list. | FR-3, FR-4, FR-5, FR-6, FR-7, FR-8, FR-9 |
| AC-5 | Availability | At least 99.5% of requests succeed per month in dev, using managed services in `us-central1`. | Uptime check on the list endpoint; monthly success rate from request logs. | FR-2, FR-11 |
| AC-6 | Testability | Every FR has at least one automated behaviour test that passes; the build fails if one fails. | CI run lists tests per FR; count of FRs with no test is 0. | FR-1 to FR-14 |
| AC-7 | Deployability | A merge to the work branch deploys to dev with no manual step in at most 15 minutes. | Time one pipeline run from push to the live check passing. | FR-1 to FR-14 |

## Notes

- Out of scope for iteration 0: scale beyond a single user's list, multi-region, offline use, and any platform choice (web or mobile is still open).
- The success target from the vision is not set, so no characteristic measures it.
