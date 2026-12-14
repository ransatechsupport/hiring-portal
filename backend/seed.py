"""Seed script to populate initial HR/applicant logins and 10 fake applicants.

Safe to run multiple times: checks for existing emails before inserting.
"""
from app.core.database import get_connection, init_db
from app.core.security import hash_password

FAKE_APPLICANTS = [
    {
        "name": "Test Student 1",
        "email": "student1@example.com",
        "phone": "9000000001",
        "college": "Sample Engineering College A",
        "degree": "B.Tech CSE",
        "passout_year": 2025,
        "skills": "Python, FastAPI, SQL",
        "status": "Applied",
    },
    {
        "name": "Test Student 2",
        "email": "student2@example.com",
        "phone": "9000000002",
        "college": "Sample Institute of Technology B",
        "degree": "B.E. IT",
        "passout_year": 2026,
        "skills": "Angular, TypeScript, CSS",
        "status": "Shortlisted",
    },
    {
        "name": "Test Student 3",
        "email": "student3@example.com",
        "phone": "9000000003",
        "college": "Demo University C",
        "degree": "MCA",
        "passout_year": 2025,
        "skills": "Java, Spring Boot, MySQL",
        "status": "Interview Scheduled",
    },
    {
        "name": "Test Student 4",
        "email": "student4@example.com",
        "phone": "9000000004",
        "college": "Example College of Engineering D",
        "degree": "B.Tech ECE",
        "passout_year": 2027,
        "skills": "C++, Python, Embedded Systems",
        "status": "Applied",
    },
    {
        "name": "Test Student 5",
        "email": "student5@example.com",
        "phone": "9000000005",
        "college": "Sample Engineering College A",
        "degree": "B.Sc Computer Science",
        "passout_year": 2026,
        "skills": "React, JavaScript, Node.js",
        "status": "Rejected",
    },
    {
        "name": "Test Student 6",
        "email": "student6@example.com",
        "phone": "9000000006",
        "college": "Demo University C",
        "degree": "B.Tech AI & DS",
        "passout_year": 2028,
        "skills": "Python, Pandas, Machine Learning",
        "status": "Shortlisted",
    },
    {
        "name": "Test Student 7",
        "email": "student7@example.com",
        "phone": "9000000007",
        "college": "Mock Technical Campus E",
        "degree": "B.Tech CSE",
        "passout_year": 2027,
        "skills": "SQL, Power BI, Excel",
        "status": "Applied",
    },
    {
        "name": "Test Student 8",
        "email": "student8@example.com",
        "phone": "9000000008",
        "college": "Sample Institute of Technology B",
        "degree": "M.Tech Software Engineering",
        "passout_year": 2025,
        "skills": "Docker, Linux, Python, AWS",
        "status": "Hired",
    },
    {
        "name": "Test Student 9",
        "email": "student9@example.com",
        "phone": "9000000009",
        "college": "Example College of Engineering D",
        "degree": "BCA",
        "passout_year": 2029,
        "skills": "HTML, CSS, JavaScript",
        "status": "Applied",
    },
    {
        "name": "Test Student 10",
        "email": "student10@example.com",
        "phone": "9000000010",
        "college": "Mock Technical Campus E",
        "degree": "B.Tech IT",
        "passout_year": 2028,
        "skills": "Python, Django, PostgreSQL",
        "status": "Interview Scheduled",
    },
]


def seed_database() -> None:
    init_db()
    conn = get_connection()
    try:
        users_to_create = [
            ("HR Admin", "hr@test.com", "Hr@12345", "hr"),
            ("Demo Applicant", "applicant@test.com", "Applicant@123", "applicant"),
        ]

        for name, email, raw_password, role in users_to_create:
            existing = conn.execute(
                "SELECT id FROM users WHERE email = ?",
                (email,),
            ).fetchone()
            if existing is None:
                conn.execute(
                    """
                    INSERT INTO users (name, email, password_hash, role)
                    VALUES (?, ?, ?, ?)
                    """,
                    (name, email, hash_password(raw_password), role),
                )

        for applicant in FAKE_APPLICANTS:
            existing = conn.execute(
                "SELECT id FROM applicants WHERE email = ?",
                (applicant["email"],),
            ).fetchone()
            if existing is None:
                conn.execute(
                    """
                    INSERT INTO applicants (
                        user_id, name, email, phone, college, degree,
                        passout_year, skills, status
                    )
                    VALUES (NULL, ?, ?, ?, ?, ?, ?, ?, ?)
                    """,
                    (
                        applicant["name"],
                        applicant["email"],
                        applicant["phone"],
                        applicant["college"],
                        applicant["degree"],
                        applicant["passout_year"],
                        applicant["skills"],
                        applicant["status"],
                    ),
                )

        conn.commit()
        print("Seed completed successfully.")
    finally:
        conn.close()


if __name__ == "__main__":
    seed_database()
