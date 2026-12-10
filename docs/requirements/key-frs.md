# Key functional requirements: Pers Toto

> Source note: the vision (docs/product/vision.md) was drafted by the agent and has not been reviewed by the person. These FRs inherit that status and may change when it is reviewed.
>
> Scope: iteration 0. Out of scope per the vision: teams, sharing and collaboration; reminders and notifications; recurring tasks; native mobile apps; integrations with calendars or other tools. No FR below covers them.
>
> Each FR names who acts, the observable result, and how to check it. The capability ids it serves end each FR.

## C01 Add and list tasks

- FR-1: The user can add a task by entering a title and submitting. Check: after submitting the title "Buy milk", the task list contains a task titled "Buy milk". (C01)
- FR-2: The user sees all their tasks in one list. Check: after adding three tasks, the list shows exactly those three tasks. (C01)
- FR-3: The user's tasks persist between visits. Check: add a task, close and reopen the application, and the task is still in the list. (C01)
- FR-4: The user cannot add a task with an empty or whitespace-only title. Check: submitting an empty title leaves the list unchanged and shows a message that a title is required. (C01)

## C02 Complete tasks

- FR-5: The user can mark an open task done. Check: after marking "Buy milk" done, it is shown as done and stays done after reopening the application. (C02)
- FR-6: The user can undo a completion and return a done task to open. Check: after undoing "Buy milk", it is shown as open. (C02)
- FR-7: The user can tell done tasks from open tasks at a glance. Check: with one done and one open task listed, the two have a visibly different presentation (for example strikethrough on the done one). (C02)

## C03 Edit and delete tasks

- FR-8: The user can change a task's title. Check: after changing "Buy milk" to "Buy oat milk", the list shows "Buy oat milk" and no "Buy milk", also after reopening the application. (C03)
- FR-9: The user cannot save a task with an empty or whitespace-only title. Check: saving an empty title keeps the previous title and shows a message that a title is required. (C03)
- FR-10: The user can delete a task. Check: after deleting "Buy milk", it is absent from the list, also after reopening the application. (C03)

## C04 Due dates

- FR-11: The user can set a due date on a task. Check: after setting 2026-12-24 on "Buy milk", the list shows 2026-12-24 beside that task. (C04)
- FR-12: The user can change a task's due date. Check: after changing the date from 2026-12-24 to 2026-12-31, the list shows 2026-12-31. (C04)
- FR-13: The user can clear a task's due date. Check: after clearing, the list shows no date for that task. (C04)
- FR-14: The user sees overdue open tasks marked as overdue. Check: an open task with a due date before today carries an overdue mark; a done task with a past date, an open task due today, and a task with no date do not. (C04)

## C05 Filter and search

- FR-15: The user can filter the list to open tasks only. Check: with open and done tasks present, the open filter lists only the open ones. (C02, C05)
- FR-16: The user can filter the list to done tasks only. Check: with open and done tasks present, the done filter lists only the done ones. (C02, C05)
- FR-17: The user can filter the list to tasks due today. Check: with tasks due yesterday, today and tomorrow, the due-today filter lists only the one due today. (C04, C05)
- FR-18: The user can search tasks by title text. Check: with tasks "Buy milk" and "Call Sam", searching "milk" lists only "Buy milk". (C05)
- FR-19: The user can clear a filter or search and see the full list again. Check: after clearing, all tasks are listed. (C01, C05)

## Capability coverage

| Capability | FRs |
|---|---|
| C01 | FR-1, FR-2, FR-3, FR-4, FR-19 |
| C02 | FR-5, FR-6, FR-7, FR-15, FR-16 |
| C03 | FR-8, FR-9, FR-10 |
| C04 | FR-11, FR-12, FR-13, FR-14, FR-17 |
| C05 | FR-15, FR-16, FR-17, FR-18, FR-19 |

## Left open (from the vision's open questions, not decided here)

Platform (web only or mobile web), accounts and sign-in, and data export are unanswered. No FR assumes any of them.
