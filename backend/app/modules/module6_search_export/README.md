# Module 6: Search & Export (Backend)

Provides filtering and search over applicants by name, skills, college, passout year, and status.
Exports filtered applicant lists as CSV (or Excel) downloads for HR.
Queries the shared `applicants` table in read-only mode.
Protect all search and export endpoints with `Depends(require_role("hr"))`.
