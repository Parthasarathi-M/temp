# Architecture characteristics

Scope: iteration 0 of Pers Toto, a basic todo list for one person (vision, "End state" and "Out of scope"). Targets below are starting values for iteration 0; the vision sets no success target yet and leaves the platform open (web or also mobile), so no characteristic assumes a platform.

## AC-1 Data isolation

- Statement: a person can read or change only the tasks they created.
- Target: 0 cross-user reads or writes across an automated test that covers list, edit, mark done and delete between two users; every cross-user request is refused.
- Check: an automated test with users A and B, run on every build; it must pass with 0 leaks.
- From: FR-10, FR-11 (C01, C03).

## AC-2 Authentication

- Statement: task data is reachable only after sign in.
- Target: 100% of task endpoints refuse an unauthenticated request; 100% of invalid-credential attempts are refused. Passwords are never stored in plain text.
- Check: an automated test calls each task endpoint with no credentials and with invalid credentials, and expects a refusal each time; a storage test finds no plain-text password.
- From: FR-9 (C03).

## AC-3 Responsiveness

- Statement: task actions feel immediate to one person.
- Target: add, edit, mark done, delete and list each complete in 500 ms or less at the 95th percentile with 1,000 tasks for one user.
- Check: a load script with 1,000 seeded tasks measures the 95th percentile for each action, run against the dev environment.
- From: FR-1 to FR-8 (C01, C02).

## AC-4 Durability

- Statement: a saved change is not lost.
- Target: 0 acknowledged changes lost across a service restart; a deleted task stays gone after reload.
- Check: an automated test adds, edits and deletes tasks, restarts the service, reloads the list, and compares it to the expected list.
- From: FR-1, FR-3, FR-4, FR-5, FR-6, FR-7, FR-8 (C01, C02).

## AC-5 Correctness of due dates

- Statement: a due date shows the same calendar day the person set, with no shift from time zone.
- Target: 0 day shifts across tests that set dates (such as 2026-12-31) under at least 3 time zones, including one at UTC-12 and one at UTC+14.
- Check: a parameterised test sets, changes and clears a due date under each time zone and compares the shown date.
- From: FR-6, FR-7, FR-8 (C02).

## AC-6 Availability

- Statement: the app is reachable when a person comes back to it.
- Target: 99.5% monthly availability in dev-grade deployment for iteration 0, measured by a health probe at one-minute intervals.
- Check: a probe against the health endpoint records success per minute; the monthly ratio is reported.
- From: FR-2, FR-9 (C01, C03); supports the success measure that a person comes back and completes tasks.

## AC-7 Testability

- Statement: every FR can be checked automatically so a change is safe to ship.
- Target: 100% of FR-1 to FR-11 each have at least one automated behaviour test that runs through the public interface; the whole suite runs in 5 minutes or less in the pipeline.
- Check: a traceability table maps each FR to its tests; the pipeline reports the suite time.
- From: FR-1 to FR-11 (C01, C02, C03).
