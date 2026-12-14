# Module 4: Status Tracker & Notes (Backend)

Lets HR update an applicant's hiring status (e.g., Applied, Shortlisted, Interviewed, Hired, Rejected).
Records every status change in the shared `status_history` table with reason and timestamp.
Also lets HR add feedback notes and ratings into the shared `notes` table.
Protect all status update and note endpoints with `Depends(require_role("hr"))`.
