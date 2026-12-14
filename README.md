# Hiring Portal (Base Project)

A full-stack **Hiring Portal** base project built with **Angular** (standalone components, plain CSS), **FastAPI**, and **SQLite**.
Login, registration, JWT authentication, role-based access control (`applicant` vs `hr`), and the applicant form are complete and tested.
Modules 2 through 7 are wired up as ready-to-use placeholders so 5 students can build them in parallel without merge conflicts.

---

## Folder Structure

```text
hiring-portal/
  .gitignore
  README.md
  backend/
    .env.example
    .env                   (local only - never commit)
    hiring_portal.db       (SQLite DB - never commit)
    requirements.txt
    seed.py
    app/
      main.py              (SHARED - wires all routers)
      core/                (SHARED - config, database, security, dependencies)
      models/schema.py     (SHARED - SQLite table definitions)
      modules/
        module1_auth/              (Complete)
        module2_resume_parsing/    (Placeholder)
        module3_skill_matching/    (Placeholder + HR Dashboard)
        module4_status_tracker/    (Placeholder)
        module5_interviews/        (Placeholder)
        module6_search_export/     (Placeholder)
        module7_bulk_import/       (Placeholder)
    tests/
  frontend/
    src/app/
      core/                (SHARED - auth service, interceptor, guards)
      layout/              (SHARED - top bar and role-based menu)
      app.routes.ts        (SHARED - lazy-loaded routes for all modules)
      features/
        module1-auth/              (Complete)
        module2-resume-parsing/    (Placeholder)
        module3-skill-matching/    (Placeholder)
        module4-status-tracker/    (Placeholder)
        module5-interviews/        (Placeholder)
        module6-search-export/     (Placeholder)
        module7-bulk-import/       (Placeholder)
```

---

## How to Run

### 1. Backend (FastAPI on port 8000)

```powershell
cd hiring-portal/backend
.\venv\Scripts\activate
python seed.py
uvicorn app.main:app --reload --port 8000
```

- API base URL: `http://localhost:8000`
- Interactive Swagger docs: `http://localhost:8000/docs`

### 2. Frontend (Angular on port 4200)

```powershell
cd hiring-portal/frontend
npm start
```

- App URL: `http://localhost:4200`

### 3. Run Backend Tests

```powershell
cd hiring-portal/backend
.\venv\Scripts\python.exe -m pytest -v
```

---

## Test Logins

| Role | Email | Password |
| :--- | :--- | :--- |
| HR | `hr@test.com` | `Hr@12345` |
| Applicant | `applicant@test.com` | `Applicant@123` |

---

## Module Ownership Table

Students must **only** edit files inside their assigned module folders.

| Module | Backend Folder (Prefix) | Frontend Folder (Route) | Status |
| :--- | :--- | :--- | :--- |
| Module 1: Auth & Base Views | `backend/app/modules/module1_auth/` (`/auth`) | `frontend/src/app/features/module1-auth/` (`/login`, `/register`, `/applicant`, `/hr`) | Complete (Lead) |
| Module 2: Resume Parsing | `backend/app/modules/module2_resume_parsing/` (`/resume`) | `frontend/src/app/features/module2-resume-parsing/` (`/hr/resume-parsing`) | Placeholder |
| Module 3: Skill Matching & HR Dashboard | `backend/app/modules/module3_skill_matching/` (`/matching`) | `frontend/src/app/features/module3-skill-matching/` (`/hr/skill-matching`) | Placeholder |
| Module 4: Status Tracker & Notes | `backend/app/modules/module4_status_tracker/` (`/status`) | `frontend/src/app/features/module4-status-tracker/` (`/hr/status-tracker`) | Placeholder |
| Module 5: Interviews | `backend/app/modules/module5_interviews/` (`/interviews`) | `frontend/src/app/features/module5-interviews/` (`/hr/interviews`) | Placeholder |
| Module 6: Search & Export | `backend/app/modules/module6_search_export/` (`/search`) | `frontend/src/app/features/module6-search-export/` (`/hr/search-export`) | Placeholder |
| Module 7: Bulk Import | `backend/app/modules/module7_bulk_import/` (`/import`) | `frontend/src/app/features/module7-bulk-import/` (`/hr/bulk-import`) | Placeholder |

**SHARED files (DO NOT EDIT without Lead approval):**
- `backend/app/main.py`
- `backend/app/core/*`
- `backend/app/models/schema.py`
- `frontend/src/app/core/*`
- `frontend/src/app/layout/*`
- `frontend/src/app/app.routes.ts`

---

## Git Rules for Students

1. **Work only in your own module folders** (both backend and frontend).
2. **Pull in the morning** (`git pull`) before starting work.
3. **Push in the evening** (`git push`) with clear commit messages.
4. **Never push `.env` or `*.db` files** (already ignored in `.gitignore`).
5. **Never edit shared files** (`core/`, `main.py`, `schema.py`, `app.routes.ts`, `layout/`). Ask the lead if a shared change is needed.

---

## Shared Database Tables (`backend/app/models/schema.py`)

> **IMPORTANT:** Students must **not** rename or remove columns without telling the lead.

1. **`users`**: `id`, `name`, `email` (unique), `password_hash`, `role` (`"applicant"` or `"hr"`), `created_at`
2. **`applicants`**: `id`, `user_id` (nullable for bulk-imported candidates), `name`, `email`, `phone`, `college`, `degree`, `passout_year`, `skills` (comma-separated text), `resume_path`, `status` (default `"Applied"`), `created_at`
3. **`interviews`**: `id`, `applicant_id`, `interview_date`, `interview_time`, `created_at`
4. **`notes`**: `id`, `applicant_id`, `note`, `rating`, `created_by`, `created_at`
5. **`status_history`**: `id`, `applicant_id`, `old_status`, `new_status`, `reason`, `changed_by`, `changed_at`
