# Module 3: Skill Matching & HR Dashboard (Backend)

Matches applicants against a list of required job skills and calculates a match score.
Provides summary statistics and applicant breakdowns for the HR dashboard.
Reads from the shared `applicants` table without modifying its schema.
All endpoints here are HR-only using `Depends(require_role("hr"))`.
