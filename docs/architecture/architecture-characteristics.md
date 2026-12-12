# Architecture characteristics: Pers Toto

Iteration 0. Sources: `docs/product/vision.md`, `docs/capabilities/` (C01, C02, C03), `docs/requirements/key-frs.md`, `/project/project.json` (GCP project `alpha-dev-80ca`, region `us-central1`, environment `dev`). Targets are starting values for a basic single-user todo app and are set for the dev environment. No secret is recorded here.

- AC-1: Security, data isolation. A user can read or change only their own tasks. Target: 0 cross-user reads or writes in an automated test with two users, across list, edit, mark done and delete. Check: an automated test where user B's requests against user A's task are refused and the task is unchanged. FRs: FR-11, FR-12.
- AC-2: Security, authentication. Every task operation requires a signed-in user. Target: 100% of task endpoints refuse an unauthenticated request with an authentication error and return no task data. Check: an automated test sends each task request without signing in. FRs: FR-10.
- AC-3: Performance. Task operations feel instant for one person's list. Target: p95 server response time at most 500 ms for add, list, edit, mark done and delete, with up to 500 tasks per user. Check: a timed test run against dev. FRs: FR-1, FR-2, FR-3, FR-4, FR-5, FR-6, FR-7, FR-8.
- AC-4: Data durability and consistency. A saved change is not lost and shows in the next list. Target: 0 lost changes; a task added, edited, marked done, given a due date or deleted shows that state in the next list after a reload. Check: a test that makes each change, reloads the list, and compares. FRs: FR-1, FR-3, FR-4, FR-5, FR-6, FR-7, FR-8, FR-9.
- AC-5: Availability. The app is usable when a person returns to it. Target: at least 99.5% monthly availability of the list endpoint in dev, on managed GCP services in `us-central1`. Check: an uptime probe on the list endpoint, reported monthly. FRs: FR-2.
- AC-6: Testability. Each key behaviour is checked by a test that runs in the build. Target: every FR-1 to FR-12 has at least one automated behaviour test, and the build fails if one fails. Check: a traceability list of FR to test, and a green build on every push. FRs: FR-1 to FR-12.
- AC-7: Deployability. A change reaches dev without manual steps. Target: one pipeline run goes from push to deployed in dev in at most 15 minutes with no manual step. Check: time the pipeline run on a push to the work branch. FRs: all (enables checking FR-1 to FR-12 in dev).

## Not chosen

- Scalability beyond one person's list, offline use and mobile support are not characteristics now: the vision sets the platform as an open question and keeps to a basic list.
