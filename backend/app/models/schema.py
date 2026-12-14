# SHARED FILE - Students must not rename or remove columns without telling the lead.

# 1. users: Stores login accounts for both applicants and HR users.
USERS_TABLE_SQL = """
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL CHECK (role IN ('applicant', 'hr')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
"""

# 2. applicants: Stores candidate profiles. user_id is NULLABLE because bulk-imported
#    applicants might not have a login account yet.
APPLICANTS_TABLE_SQL = """
CREATE TABLE IF NOT EXISTS applicants (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NULL UNIQUE,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    college TEXT NOT NULL,
    degree TEXT NOT NULL,
    passout_year INTEGER NOT NULL,
    skills TEXT NOT NULL DEFAULT '',
    resume_path TEXT NULL,
    status TEXT NOT NULL DEFAULT 'Applied',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);
"""

# 3. interviews: Stores scheduled interview dates and times for applicants.
INTERVIEWS_TABLE_SQL = """
CREATE TABLE IF NOT EXISTS interviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    applicant_id INTEGER NOT NULL,
    interview_date TEXT NOT NULL,
    interview_time TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (applicant_id) REFERENCES applicants(id) ON DELETE CASCADE
);
"""

# 4. notes: Stores HR feedback notes and ratings for applicants.
NOTES_TABLE_SQL = """
CREATE TABLE IF NOT EXISTS notes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    applicant_id INTEGER NOT NULL,
    note TEXT NOT NULL,
    rating INTEGER NULL,
    created_by INTEGER NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (applicant_id) REFERENCES applicants(id) ON DELETE CASCADE,
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
);
"""

# 5. status_history: Audit log of every status change for an applicant.
STATUS_HISTORY_TABLE_SQL = """
CREATE TABLE IF NOT EXISTS status_history (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    applicant_id INTEGER NOT NULL,
    old_status TEXT NULL,
    new_status TEXT NOT NULL,
    reason TEXT NULL,
    changed_by INTEGER NULL,
    changed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (applicant_id) REFERENCES applicants(id) ON DELETE CASCADE,
    FOREIGN KEY (changed_by) REFERENCES users(id) ON DELETE SET NULL
);
"""

ALL_TABLES_SQL = [
    USERS_TABLE_SQL,
    APPLICANTS_TABLE_SQL,
    INTERVIEWS_TABLE_SQL,
    NOTES_TABLE_SQL,
    STATUS_HISTORY_TABLE_SQL,
]
