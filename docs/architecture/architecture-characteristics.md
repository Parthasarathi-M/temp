# Architecture characteristics

Sources: `docs/product/vision.md` (drafted by the agent under delegation, not yet reviewed), `docs/requirements/key-frs.md` (FR-1 to FR-18), `docs/capabilities/C01` to `C05`, `/project/project.json`. Scope is iteration 0 only. Platform, sign-in and export are open in the vision, so no characteristic depends on them.

## AC-1: Fast capture

- Why: the success measure is capturing a task in under 10 seconds. Source: vision Success measure; FR-4, FR-1.
- Target: from opening the app, a task is added in at most 3 user actions and under 10 s; the server answers an add, edit, done or delete in under 300 ms at the 95th percentile.
- Check: a scripted end-to-end test times the add flow against the dev deployment; a load check of 100 requests reports the p95.

## AC-2: Durability

- Why: tasks must still be there after closing and reopening. Source: FR-3, FR-1, FR-9.
- Target: 0 tasks lost across an application restart or redeploy; a deleted task stays deleted.
- Check: a test adds tasks, restarts the application, and compares the list before and after.

## AC-3: Clear state at a glance

- Why: the user must tell done from open, overdue, and due today without effort. Source: vision Success measure; FR-7, FR-13, FR-14, FR-17.
- Target: each task in the list shows its done state, its due date and its overdue mark; the "due today" filter returns the right set in 100% of the test cases.
- Check: browser tests assert the done, overdue and due-today appearance for each case.

## AC-4: Correct dates

- Why: overdue and due-today depend on what "today" means. Source: FR-10 to FR-14, FR-17.
- Target: "today" is the user's local calendar date; 0 wrong results in boundary tests (yesterday, today, tomorrow, no date, done task with a past date).
- Check: unit tests on the overdue and due-today rules with a fixed clock.

## AC-5: Deployable and verified

- Why: the project's done state is "checks green", and the dev environment is GCP project `alpha-dev-80ca`, region `us-central1`. Source: `/project/project.json`; all FRs need a running app to be checked.
- Target: one pipeline run builds, tests and deploys the app to the dev environment with all checks green; the app is reachable after deploy and answers a health check with success.
- Check: the pipeline result and the health check call after deploy.

## AC-6: Simple to change

- Why: the product is small and the capabilities (C01 to C05) arrive one by one. Source: capabilities C01 to C05.
- Target: each capability's behaviour is covered by at least one automated test per FR (18 FRs, 18 or more tests); the full test suite runs in under 5 minutes.
- Check: a map of FR to test, and the timed test run in the pipeline.
