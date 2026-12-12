# Architecture characteristics

Source: `docs/product/vision.md`, `docs/capabilities/C01` to `C03`, `docs/requirements/key-frs.md`. Iteration 0: a basic single-person todo list. Targets are starting values to check, not final commitments; the vision's success target is not yet set.

- AC-1: Security (data isolation). A user can read or change only their own tasks.
  - From: FR-10, FR-11, FR-12.
  - Target: 0 of the cross-user and signed-out requests in the test set return or change another person's task; every such request is refused.
  - Check: an automated test signs in as two users and as nobody, and tries to list, edit and delete the other's task.

- AC-2: Security (authentication). Every task operation requires a signed-in user.
  - From: FR-10.
  - Target: 100% of task endpoints reject a request with no valid session.
  - Check: an automated test calls each task endpoint with no session and expects a refusal.

- AC-3: Data durability. A saved task is not lost.
  - From: FR-1, FR-3, FR-4, FR-6, FR-7, FR-8.
  - Target: 0 lost tasks or changes after an application restart or redeploy; a write is stored before the user sees it confirmed.
  - Check: an automated test adds and changes a task, restarts the application, and reads the same state back.

- AC-4: Performance (responsiveness). Task actions feel instant.
  - From: FR-1 to FR-9.
  - Target: p95 server response time at most 300 ms for add, list, edit, done and delete, with up to 500 tasks for one user.
  - Check: a load test of 20 concurrent users on the dev environment, reading the p95 latency.

- AC-5: Correctness (consistency of shown state). The list shows the result of an action at once.
  - From: FR-1, FR-3, FR-4, FR-5, FR-7, FR-8, FR-9.
  - Target: after any action succeeds, the next list read shows the new state in 100% of test cases (no stale list).
  - Check: an automated test performs each action and reads the list straight after.

- AC-6: Availability (dev environment). The app is reachable during use.
  - From: FR-1 to FR-12.
  - Target: at least 99% monthly availability on the single dev environment (GCP project `alpha-dev-80ca`, region `us-central1`); no multi-region.
  - Check: an uptime probe on the health endpoint every minute, reported monthly.

- AC-7: Maintainability (testability). Every FR is checked by an automated test that runs in the pipeline.
  - From: FR-1 to FR-12.
  - Target: 12 of 12 FRs have at least one behaviour test; the pipeline fails when any test fails.
  - Check: a traceability list maps each FR to its test, and the pipeline run is green.

## Not chosen in iteration 0

- Scalability beyond one person's list, offline use, and mobile support: the platform and success target are open questions in the vision, and nothing in the key FRs calls for them.
