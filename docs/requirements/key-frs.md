# Key functional requirements

Product: Pers Toto, a basic single-user todo list (domain: personal productivity / task management).
Scope: iteration 0. Team or shared tasks and anything beyond a basic todo list are out of scope (vision, "Out of scope").

Each requirement names who acts, the result they can see, and how to check it. The capability ids it serves end the line.

## Tasks (C01)

- **FR-1** A signed-in user can add a task with a title, and the task then appears in their task list. Check: add a task titled "Buy milk"; the list shows "Buy milk". (C01)
- **FR-2** A signed-in user can see all their tasks in one list. Check: add three tasks; the list shows all three. (C01)
- **FR-3** A signed-in user can mark a task done, and the list shows it as done. Check: mark a task done; the list shows it done, also after a page reload. (C01)
- **FR-4** A signed-in user can mark a done task as not done, and the list shows it as not done. Check: mark a done task not done; the list shows it not done, also after a reload. (C01)
- **FR-5** A signed-in user can edit a task's title, and the list shows the new title. Check: change "Buy milk" to "Buy oat milk"; the list shows "Buy oat milk" and no longer "Buy milk". (C01)
- **FR-6** A signed-in user can delete a task, and it no longer appears in the list. Check: delete a task; the list does not show it, also after a reload. (C01)

## Due dates (C02)

- **FR-7** A signed-in user can give a task a due date, and the list shows that date next to the task. Check: set 2026-12-31 on a task; the list shows 2026-12-31 for it. (C02, C01)
- **FR-8** A signed-in user can change a task's due date, and the list shows the new date. Check: change 2026-12-31 to 2027-01-15; the list shows 2027-01-15 only. (C02, C01)
- **FR-9** A signed-in user can clear a task's due date, and the list shows no date for it. Check: clear the date; the list shows no due date for that task. (C02, C01)
- **FR-10** A signed-in user can add a task with no due date, and the task is saved and listed. Check: add a task without a date; it appears in the list with no due date. (C02, C01)

## Sign in and ownership (C03)

- **FR-11** A person can sign in and then reach their own task list. Check: sign in with valid credentials; the task list opens. (C03)
- **FR-12** A person who has not signed in cannot see or change any task. Check: request the task list without signing in; no tasks are returned and the person is asked to sign in. (C03)
- **FR-13** A signed-in user sees only the tasks they created. Check: users A and B each add a task; A's list shows only A's task and B's list shows only B's. (C03, C01)
- **FR-14** A signed-in user cannot change or delete another user's task. Check: as user A, try to edit, complete or delete B's task; the request is refused and B's task is unchanged. (C03, C01)

## Open questions carried from the vision

- Platform (web only, or also mobile) is not decided; the FRs above do not depend on it.
- The success target is not set; no FR measures it.
