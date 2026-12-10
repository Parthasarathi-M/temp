# Architecture characteristics: Pers Toto

> Scope: iteration 0. Derived from docs/product/vision.md, docs/requirements/key-frs.md and docs/capabilities/. The vision is an unreviewed agent draft, so these inherit that status. Platform, accounts and export are open questions; no characteristic assumes them. Targets are starting values to check, not final commitments.

## AC-1 Capture speed

- Target: a user adds a task (open the add field, type a title, submit) in under 10 seconds; the new task appears in the list within 200 ms of submit at the 95th percentile, with up to 1,000 tasks stored.
- Check: a browser end-to-end test times the add flow and asserts the 10 s budget and the 200 ms 95th-percentile render over 20 runs.
- Traces to: vision success measure (capture under 10 seconds); FR-1, FR-2.

## AC-2 Durability

- Target: no acknowledged task change (add, edit, complete, undo, delete, due date) is lost; 0 lost changes across an application restart and a page reload.
- Check: an end-to-end test performs each change, restarts the application, reloads, and asserts the state is unchanged.
- Traces to: vision problem (things are forgotten); FR-3, FR-5, FR-8, FR-10.

## AC-3 Glanceability (read and filter latency)

- Target: the list, the overdue marks and any filter or search result render within 200 ms at the 95th percentile for up to 1,000 tasks; "due today" is correct for the user's local date.
- Check: an end-to-end test seeds 1,000 tasks and times each filter and search; a unit test fixes the clock and asserts the due-today and overdue results from the FR-14 and FR-17 checks.
- Traces to: vision success measure (find what is due today at a glance); FR-7, FR-14, FR-15, FR-16, FR-17, FR-18, FR-19.

## AC-4 Input integrity

- Target: 100% of empty or whitespace-only titles are rejected on add and edit with a "title is required" message and no state change; titles over 200 characters are rejected or limited, with markup in a title rendered as text, never run.
- Check: behaviour tests submit empty, whitespace-only, 201-character and markup titles through the real interface and assert the list, stored data and message.
- Traces to: FR-4, FR-9; security review of input at the edges.

## AC-5 Availability

- Target: 99.5% monthly availability of the deployed dev environment for reads and writes, measured by an uptime probe on the list endpoint every minute.
- Check: the uptime probe result over a calendar month; the post-deploy health check passes before a deploy counts as done.
- Traces to: vision success measure (daily use for four weeks); project.json environment dev (gcp, us-central1).

## AC-6 Testability and changeability

- Target: every FR has at least one automated behaviour test mapped to its Check; core logic has no I/O imports; the build, lint and tests pass in CI in under 10 minutes on every push.
- Check: a traceability listing maps FR-1 to FR-19 to tests with 0 unmapped FRs; a dependency-rule check fails on I/O imports in core; CI duration is read from the pipeline run.
- Traces to: project standards (test first, I/O only at the edges); all FRs; project.json done is checks-green.

## AC-7 Security and data privacy

- Target: 0 secrets in the repository or logs; all traffic over HTTPS; 0 high or critical findings from the dependency and secret scan on each push; a single user's data is never served to another caller once accounts are decided.
- Check: a secret scan and a dependency audit run in CI and must pass; a deployed-environment test asserts that plain HTTP is redirected or refused.
- Traces to: vision "one person managing their own tasks"; open question on accounts and sign-in; project rule to review the security of every push.
