# Key functional requirements: Pers Toto

Iteration 0. Sources: `docs/product/vision.md` (V) and `docs/capabilities/` (C01, C02, C03). Each FR ends with the capabilities it serves. The vision's out of scope items (shared tasks, anything beyond a basic todo list) are not covered.

- FR-1: A signed-in user can add a task with a title, and the task then appears in their task list. Check: add "Buy milk" and see it in the list. Source: C01, V End state. (C01)
- FR-2: A signed-in user can see a list of all their tasks. Check: after adding three tasks, the list shows all three. Source: C01. (C01)
- FR-3: A signed-in user can mark a task done, and mark it not done again, and the list shows the new state. Check: mark a task done, see it shown as done; mark it not done, see it shown as not done. Source: C01, V End state. (C01)
- FR-4: A signed-in user can edit the title of a task, and the list shows the new title. Check: change "Buy milk" to "Buy oat milk" and see the new title. Source: C01. (C01)
- FR-5: A signed-in user can delete a task, and it no longer appears in the list. Check: delete a task and see it gone, also after reloading the list. Source: C01. (C01)
- FR-6: A signed-in user can give a task a due date, and the list shows that date beside the task. Check: set 2026-12-31 on a task and see that date in the list. Source: C02, V End state. (C01, C02)
- FR-7: A signed-in user can change the due date of a task, and the list shows the new date. Check: change 2026-12-31 to 2027-01-15 and see the new date. Source: C02. (C01, C02)
- FR-8: A signed-in user can clear the due date of a task, and the list shows the task with no date. Check: clear the date and see none beside the task. Source: C02. (C01, C02)
- FR-9: A task can be saved without a due date. Check: add a task with no date and see it in the list with no date. Source: V End state ("optional due dates"), C02. (C01, C02)
- FR-10: A person can sign in, and a person who is not signed in cannot see or change any task. Check: without signing in, a request to list tasks is refused and shows no tasks. Source: C03. (C03)
- FR-11: A signed-in user sees only the tasks they created. Check: with two users each holding one task, each sees only their own task in the list. Source: C03, V Who has it. (C01, C03)
- FR-12: A signed-in user cannot edit, mark done or delete a task that belongs to another user. Check: user B's attempt to change or delete user A's task is refused and the task is unchanged. Source: C03. (C01, C03)

## Open questions carried from the vision

- Platform (web only, or also mobile) is not set; no FR depends on it.
- The success target is not set; it is a product measure, not an FR.
