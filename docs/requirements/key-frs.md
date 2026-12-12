# Key functional requirements: Pers Toto

Sources: docs/product/vision.md (End state), docs/capabilities/C01, C02, C03.
Scope: iteration 0, a basic personal todo list. Team or shared tasks are out of scope.

- **FR-1** A signed-in user can add a task with a title and then see it in their task list. Check: add a task titled "Buy milk"; the list shows "Buy milk". (C01)
- **FR-2** A signed-in user can mark a task done and mark it not done again. Check: mark a task done, and the list shows it as done; mark it not done, and the list shows it as not done. (C01)
- **FR-3** A signed-in user can edit a task's title. Check: change "Buy milk" to "Buy oat milk"; the list shows the new title and not the old one. (C01)
- **FR-4** A signed-in user can delete a task. Check: delete a task; it no longer appears in the list, including after a reload. (C01)
- **FR-5** A signed-in user can set an optional due date when adding a task or later. Check: set 2026-12-31 on a task; the list shows 2026-12-31 beside that task. (C02)
- **FR-6** A signed-in user can change or clear a task's due date. Check: change the date to 2027-01-05, and the list shows it; clear it, and the list shows no due date for that task. (C02)
- **FR-7** A person can sign in and sign out. Check: with valid credentials the person reaches their task list; after sign-out the task list is not reachable without signing in again. (C03)
- **FR-8** A signed-in user sees only the tasks they created. Check: user A adds a task; user B signs in and B's list does not show it. (C03)
- **FR-9** A signed-in user cannot change or delete another user's task. Check: user B requests to edit, complete or delete user A's task by its id; the request is refused and A's task is unchanged. (C01, C03)

Open questions from the vision (platform, success target) are not decided here.
