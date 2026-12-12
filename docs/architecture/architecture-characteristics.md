# Architecture characteristics: Pers Toto

Sources: docs/product/vision.md, docs/requirements/key-frs.md, docs/capabilities/C01, C02, C03, /project/project.json.
Scope: iteration 0, a basic personal todo list for one person at a time. Platform and success target are open questions and are not decided here.

- **AC-1 Security: tenant isolation.** A signed-in user can read or change only their own tasks.
  - Target: 0 cross-user reads or writes across the automated isolation suite; every request for another user's task id is refused (403 or 404) and the task is unchanged.
  - Check: automated test where user B reads, edits, completes and deletes user A's task by id.
  - From: FR-8, FR-9.

- **AC-2 Security: authentication.** No task data is reachable without a valid session.
  - Target: 100% of task endpoints return 401 without a valid session; passwords are stored only as salted hashes; sessions end on sign-out.
  - Check: automated test calling every task endpoint unauthenticated and after sign-out; a review of the stored credential format.
  - From: FR-7, FR-8.

- **AC-3 Performance: responsiveness.** Task actions feel instant for a normal personal list.
  - Target: p95 server response under 300 ms for add, edit, complete, delete and list, with up to 500 tasks per user.
  - Check: a load script against the dev environment reporting p95.
  - From: FR-1 to FR-6.

- **AC-4 Durability: no lost tasks.** A task the user has saved is still there later.
  - Target: 0 lost tasks after an acknowledged write, including after a reload or a service restart; deleted tasks stay deleted.
  - Check: automated test that writes, restarts the service, and reads back.
  - From: FR-1, FR-4.

- **AC-5 Availability: dev service.** The app is usable when the person returns to it.
  - Target: 99.5% monthly availability of the app and its task API in the dev environment (alpha-dev-80ca, us-central1), measured by an uptime check on a health endpoint.
  - Check: uptime check report.
  - From: vision success measure (a person comes back and completes tasks).

- **AC-6 Correctness: input validity.** Task data stays well-formed.
  - Target: a title is 1 to 200 characters and a due date is a valid calendar date (YYYY-MM-DD) or absent; 100% of invalid input is rejected with a typed error and nothing is stored.
  - Check: automated tests with empty, over-long and malformed titles and dates; a due date can be set, changed and cleared.
  - From: FR-1, FR-3, FR-5, FR-6.

- **AC-7 Maintainability: testability and delivery.** Each requirement is checked by an automated test on every change.
  - Target: every FR-1 to FR-9 has at least one passing behaviour test; the pipeline build and tests finish in under 10 minutes and block a merge when red.
  - Check: a traceability list of FR to test; the pipeline run time.
  - From: FR-1 to FR-9; done criterion "checks-green" in project.json.

Not chosen, to keep iteration 0 basic: scalability beyond one person's list, offline use, multi-region, accessibility conformance level, and internationalisation. Revisit once the platform and success target are decided.
