README.md
My Todo Dashboard

This is a small task dashboard built using React + TypeScript.
Users can add, edit, delete and manage tasks, and see quick insights like total tasks, completed tasks and overdue tasks.
Data is stored in localStorage, so tasks stay even after refresh.

------------------------------------------------------------------

Architecture:

The app is built using small reusable components.

App → holds the main tasks state
DashboardPage → manages filters, sorting and layout
TaskForm → add/edit tasks
TaskList & TaskItem → show tasks
FilterBar → filter and sort controls
AnalyticsPanel → shows stats

State is kept minimal and passed via props.
All task updates happen from the top so data flow stays clear.

---------------------------------------------------

Task Model

Each task has:
title
priority
status
due date
created date

Created date stays same even after editing.

--------------------------------------------------------

Analytics Logic

Analytics are calculated from the task list:

total tasks
completed tasks
overdue tasks
completion %
most common priority

This is done using a small utility function instead of storing extra state.

----------------------------------------------------------

UI & Layout

I used a dashboard layout with:

left side → form and filters
right side → analytics and task cards

-------------------------------------------------------

Extra Improvements

Tasks saved in localStorage
Form resets on cancel
Scroll to form when editing
Sorting by due date and priority
UI improved 

-------------------------------------------------------

Run locally :

npm install  
npm run dev

-----------------------------------------------------------

Build:

npm run build
