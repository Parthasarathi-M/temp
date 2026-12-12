# Key functional requirements

Source: `docs/product/vision.md` (End state) and `docs/capabilities/C01` to `C03`. Iteration 0: a basic todo list only; team or shared tasks are out of scope.

- FR-1: A signed-in user can add a task with a title, and the task then appears in their task list. (C01)
- FR-2: A signed-in user can see a list of all their own tasks. (C01)
- FR-3: A signed-in user can mark a task done, and mark it not done again; the list shows the new state. (C01)
- FR-4: A signed-in user can edit the title of a task, and the list shows the new title. (C01)
- FR-5: A signed-in user can delete a task, and it no longer appears in their list. (C01)
- FR-6: A signed-in user can give a task a due date, when adding it or later. (C02)
- FR-7: A signed-in user can change the due date of a task, and the list shows the new date. (C02)
- FR-8: A signed-in user can clear the due date of a task, and the list shows the task with no due date. (C02)
- FR-9: A signed-in user sees the due date of each task in the task list. (C02)
- FR-10: A person can sign in, and until they do, they cannot see or change any task. (C03)
- FR-11: A signed-in user sees only the tasks they created; another person's tasks never appear in their list. (C03, C01)
- FR-12: A signed-in user cannot change or delete a task that belongs to another person; the attempt is refused and the task is unchanged. (C03, C01)

## Open questions carried from the vision

- Platform (web only, or also mobile) is not yet decided.
- The success target is not yet set.
