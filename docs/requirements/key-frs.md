# Key functional requirements

Scope: a basic todo list for one person managing their own tasks. Team or shared tasks and anything beyond a basic todo list are out of scope (vision, "Out of scope").

Each FR names who acts, the result they can observe, how a tester checks it, and ends with the capability ids it serves.

## FR-1

The signed-in user can add a task with a title and see it in their task list.
Check: add a task titled "Buy milk"; the list shows "Buy milk". (C01)

## FR-2

The signed-in user can see the list of their tasks.
Check: with three tasks added, the list shows exactly those three; with none, it shows an empty list. (C01)

## FR-3

The signed-in user can mark a task done and mark it not done again.
Check: mark a task done; the list shows it as done. Mark it not done; the list shows it as not done. (C01)

## FR-4

The signed-in user can edit the title of a task.
Check: change the title from "Buy milk" to "Buy oat milk"; the list shows the new title and no longer the old one. (C01)

## FR-5

The signed-in user can delete a task.
Check: delete a task; it no longer appears in the list, also after reloading the list. (C01)

## FR-6

The signed-in user can give a task a due date, when adding it or later.
Check: set the due date 2026-12-31 on a task; the list shows 2026-12-31 on that task. (C02)

## FR-7

The signed-in user can change the due date of a task.
Check: change a task's due date from 2026-12-31 to 2027-01-15; the list shows 2027-01-15 and not 2026-12-31. (C02)

## FR-8

The signed-in user can clear the due date of a task.
Check: clear the due date of a task that has one; the list shows that task with no due date. (C02)

## FR-9

A person can sign in and then reach their own task list.
Check: sign in with valid credentials; the task list opens. Try with invalid credentials; access is refused and no task list shows. (C03)

## FR-10

The signed-in user sees only the tasks they created.
Check: user A adds "A task" and user B adds "B task"; A's list shows only "A task" and B's list shows only "B task". (C01, C03)

## FR-11

The signed-in user cannot change or delete another person's task.
Check: as user B, try to edit, mark done or delete a task that user A created; the request is refused and A's task is unchanged. (C03)

## Coverage

| Capability | FRs |
|---|---|
| C01 Add, complete, edit and delete tasks | FR-1, FR-2, FR-3, FR-4, FR-5, FR-10 |
| C02 Due dates | FR-6, FR-7, FR-8 |
| C03 Sign in | FR-9, FR-10, FR-11 |

Sources: docs/product/vision.md (End state, Out of scope); docs/capabilities/C01-manage-tasks.md, C02-due-dates.md, C03-sign-in.md.
