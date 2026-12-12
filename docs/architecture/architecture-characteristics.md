# Architecture characteristics

Source: `docs/product/vision.md`, `docs/requirements/key-frs.md` (FR-1 to FR-9), `docs/capabilities/C01` to `C03`, and `/project/project.json` (GCP, region us-central1, environment dev).

The vision sets no success target and no load figure. Every numeric target below is an **assumption** until the person confirms it. Each has a way to check it.

## AC-1: Data isolation between people

- **Target:** 0 cases in which a person reads or changes another person's task. An unauthenticated request returns no task data (100% refused).
- **Check:** an automated test with two people each holding a task: each lists only their own, and a request by id for the other's task is refused. Repeat for read, edit, mark done, and delete. An unauthenticated request to each task endpoint is refused.
- **Why:** FR-9 and FR-8 (C01, C03). The vision ends on "their own tasks", and a leak breaks the core promise.

## AC-2: Authentication and secret handling

- **Target:** every task endpoint requires a valid sign-in (100% of endpoints). No secret is stored in the repo or a log (0 findings from a secret scan on each push).
- **Check:** a test that calls every task endpoint without a session and expects refusal. A secret scan runs in the pipeline.
- **Why:** FR-8 (C03). Sign-in is the gate to all task data.

## AC-3: Data durability

- **Target (assumption):** no loss of a saved task: an acknowledged add, edit, tick or delete is still there after a reload and after a service restart. Managed storage with automated daily backups kept 7 days. Recovery point objective 24 hours.
- **Check:** a test that writes, restarts the service, and reads back. Confirm in the dev environment that the backup setting is on.
- **Why:** FR-1 to FR-7. The problem is forgetting tasks, so a lost task defeats the product.

## AC-4: Usability and simplicity

- **Target (assumption):** a new person adds a first task in at most 3 steps after signing in, with no instructions. Each task action (add, tick, edit, delete, set due date) takes one visible control.
- **Check:** a scripted end-to-end test counts the steps for FR-1. A manual walk-through of FR-1 to FR-7 by one person who has not seen the app.
- **Why:** vision "a simple list" and "nothing beyond a basic todo list". The success measure (people return and complete tasks) depends on low friction.

## AC-5: Performance

- **Target (assumption):** for one person with up to 500 tasks, the task list loads in 1 s or less at the 95th percentile, and an add, edit, tick or delete confirms in 500 ms or less at the 95th percentile, measured in us-central1 from a client in the same continent.
- **Check:** a load test against dev with a seeded list of 500 tasks, reporting p95.
- **Why:** FR-2 to FR-5. A list that feels slow stops being the easy place to put a task.

## AC-6: Availability

- **Target (assumption):** 99.5% monthly availability of the sign-in and task endpoints (about 3.6 hours of downtime a month). No on-call is promised for a personal todo app.
- **Check:** an uptime probe on the dev health endpoint, reported monthly.
- **Why:** FR-2, FR-8. A person must reach their list when they remember a task. The vision sets no stricter need, so a higher target would add cost with no stated benefit.

## AC-7: Maintainability and cost

- **Target (assumption):** the app stays a small codebase with one deployable and one managed data store in a single GCP region (us-central1). Dev environment cost of at most 20 USD a month. A new change passes the full test suite and pipeline in 10 minutes or less.
- **Check:** the monthly GCP billing report for project `alpha-dev-80ca`. The pipeline run time on each push. The component count in the architecture document.
- **Why:** the vision limits scope to a basic todo list for one person, so low run cost and fast change come before scale. This also keeps room for the open question on mobile.

## Open points

- Web only or also mobile is unanswered (vision). It could change AC-4 and AC-5.
- No success target is set (vision), so AC-4 and AC-5 are not tied to a retention figure.
