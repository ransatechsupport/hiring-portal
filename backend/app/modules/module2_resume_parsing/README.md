# Module 2: Resume Parsing (Backend)

Allows applicants or HR to upload resume files (PDF/DOCX) and save them to the uploads folder.
Extracts candidate details such as skills, education, and contact info from the uploaded resume.
Updates the applicant's `resume_path` and `skills` columns in the shared `applicants` table.
All endpoints for HR management should use `Depends(require_role("hr"))`.
