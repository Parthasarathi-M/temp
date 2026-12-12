# Key functional requirements

Source: docs/product/vision.md (End state), docs/capabilities/C01-C03. Iteration 0, basic todo list only.

- **FR-1** A signed-in user can add a task with a title. Check: after adding "Buy milk", the task list shows "Buy milk" as not done, and it is still there after a reload. (C01)
- **FR-2** A signed-in user can see a list of their own tasks. Check: with three tasks added, the list shows exactly those three. (C01)
- **FR-3** A signed-in user can mark a task done and mark it not done again. Check: marking a task done shows it as done after reload; unmarking shows it as not done. (C01)
- **FR-4** A signed-in user can edit a task's title. Check: after changing "Buy milk" to "Buy oat milk", the list shows the new title and not the old one. (C01)
- **FR-5** A signed-in user can delete a task. Check: after deleting a task, it no longer appears in the list, including after reload. (C01)
- **FR-6** A signed-in user can set a due date on a task. Check: after setting 2026-12-31 on a task, the list shows 2026-12-31 for that task. (C02)
- **FR-7** A signed-in user can change or clear a task's due date. Check: after changing it to 2027-01-05 the list shows that date; after clearing it the list shows no due date for the task. (C02)
- **FR-8** A person can sign in and out. Check: with valid credentials the person reaches their task list; with invalid credentials they are refused and see no tasks; after sign out the task list cannot be opened until they sign in again. (C03)
- **FR-9** A signed-in user sees and changes only their own tasks. Check: with user A and user B each holding a task, A's list shows only A's task, and A's attempt to read, edit, complete or delete B's task is refused. (C01, C03)
