# Architecture characteristics

Source: docs/product/vision.md, docs/requirements/key-frs.md. Iteration 0, basic todo list for one person, deployed to GCP project alpha-dev-80ca, region us-central1. Targets are starting values to confirm with the person.

- **AC-1 Data isolation (security).** A user can read or change only their own tasks. Target: 0 cross-user reads or writes in an automated test of every task action; every task request is refused without a valid sign-in. Serves FR-8, FR-9.
- **AC-2 Durability.** A saved task is not lost. Target: a task added, edited, completed or deleted is still in that state after reload and after a service restart; no acknowledged write lost. Serves FR-1, FR-3, FR-4, FR-5, FR-7.
- **AC-3 Responsiveness (performance).** Task actions feel immediate. Target: 95th percentile of add, edit, complete, delete and list requests under 500 ms at the server for a list of up to 500 tasks.
- **AC-4 Availability.** The list is there when the person comes back. Target: 99.5% monthly availability for the dev-stage service, no scheduled downtime needed for normal use.
- **AC-5 Simplicity and maintainability.** The product stays a basic todo list. Target: one deployable app, one data store, and all of FR-1 to FR-9 covered by automated behaviour tests that pass before each deploy.
- **AC-6 Low cost (cost efficiency).** One person's list costs almost nothing to host. Target: idle cost near zero (scale to zero) and under 10 USD per month in alpha-dev-80ca.
- **AC-7 Portability of clients (usability).** The platform is an open question (web only or also mobile). Target: the task actions are served by one API that a web client uses today and a mobile client could use later, with the web page usable at 360 px width.
