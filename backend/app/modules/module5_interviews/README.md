# Module 5: Interviews (Backend)

Allows HR to schedule, reschedule, and list interviews for applicants.
Stores interview dates and times in the shared `interviews` table.
Can optionally update applicant status or show upcoming interview schedules.
Protect HR scheduling endpoints with `Depends(require_role("hr"))`.
