# Module 7: Bulk Import (Backend)

Allows HR to upload a CSV file of applicants from colleges or job fairs.
Validates rows and inserts them into the shared `applicants` table with `user_id = NULL`.
Reports how many rows succeeded and which rows had validation errors.
Protect all import endpoints with `Depends(require_role("hr"))`.
