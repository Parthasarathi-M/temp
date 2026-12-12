# Key functional requirements

Source: `docs/product/vision.md` (End state, Out of scope) and `docs/capabilities/C01` to `C03`.
Each line names who acts, the result they can see, how to check it, and the capabilities it serves.

- FR-1: A signed-in person can add a task with a title, and the task then appears in their task list. Check: add "Buy milk"; it is listed. (C01)
- FR-2: A signed-in person can see the list of all their own tasks, each shown as done or not done. Check: after adding two tasks, both are listed with their state. (C01)
- FR-3: A signed-in person can mark a task done, and mark it not done again. Check: tick a task, reload; it shows done; untick, reload; it shows not done. (C01)
- FR-4: A signed-in person can edit the title of a task. Check: change the title, reload; the new title is listed. (C01)
- FR-5: A signed-in person can delete a task. Check: delete a task, reload; it is no longer listed. (C01)
- FR-6: A signed-in person can set a due date when they add a task or later. Check: set 2026-12-31 on a task; it is listed with that date. (C02)
- FR-7: A signed-in person can change or clear the due date of a task. Check: change it, then clear it; the list shows the new date, then none. (C02)
- FR-8: A person can sign in to reach their tasks. Check: after signing in, the person sees their task list; without signing in, no task is shown. (C03)
- FR-9: A signed-in person sees and changes only their own tasks, never another person's. Check: with two people each holding a task, each sees only their own, and a request for the other's task is refused. (C01, C03)

## Out of scope (from the vision)

Team or shared tasks, and anything beyond a basic todo list.

## Open questions carried from the vision

Web only or also mobile; the success target is not yet set.
