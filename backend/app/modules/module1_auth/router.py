from fastapi import APIRouter, Depends, HTTPException, status

from app.core.database import get_connection
from app.core.dependencies import get_current_user, require_role
from app.core.security import create_token, hash_password, verify_password
from app.modules.module1_auth.schemas import (
    ApplicationRequest,
    LoginRequest,
    RegisterRequest,
)

router = APIRouter(prefix="/auth", tags=["Module 1 - Auth"])


@router.post("/register", status_code=status.HTTP_201_CREATED)
def register(payload: RegisterRequest):
    """Register a new user. Always assigns role 'applicant'."""
    email = payload.email.strip().lower()
    conn = get_connection()
    try:
        existing = conn.execute(
            "SELECT id FROM users WHERE email = ?",
            (email,),
        ).fetchone()
        if existing is not None:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="An account with this email already exists",
            )

        password_hash = hash_password(payload.password)
        cursor = conn.execute(
            """
            INSERT INTO users (name, email, password_hash, role)
            VALUES (?, ?, ?, 'applicant')
            """,
            (payload.name, email, password_hash),
        )
        conn.commit()
        user_id = cursor.lastrowid
        return {
            "id": user_id,
            "name": payload.name,
            "email": email,
            "role": "applicant",
        }
    finally:
        conn.close()


@router.post("/login")
def login(payload: LoginRequest):
    """Authenticate a user and return a JWT token, role, and name."""
    email = payload.email.strip().lower()
    conn = get_connection()
    try:
        user = conn.execute(
            "SELECT id, name, email, password_hash, role FROM users WHERE email = ?",
            (email,),
        ).fetchone()
    finally:
        conn.close()

    if user is None or not verify_password(payload.password, user["password_hash"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password",
        )

    token = create_token(user_id=user["id"], role=user["role"])
    return {
        "token": token,
        "role": user["role"],
        "name": user["name"],
    }


@router.get("/me")
def get_me(current_user: dict = Depends(get_current_user)):
    """Return the currently logged-in user's profile."""
    return current_user


@router.get("/hr/applicants")
def list_all_applicants(_hr_user: dict = Depends(require_role("hr"))):
    """Return all applicants (HR only)."""
    conn = get_connection()
    try:
        rows = conn.execute(
            """
            SELECT id, user_id, name, email, phone, college, degree,
                   passout_year, skills, resume_path, status, created_at
            FROM applicants
            ORDER BY id DESC
            """
        ).fetchall()
        return [dict(row) for row in rows]
    finally:
        conn.close()


@router.post("/apply")
def submit_application(
    payload: ApplicationRequest,
    current_user: dict = Depends(require_role("applicant")),
):
    """Save or update the logged-in applicant's application form."""
    conn = get_connection()
    try:
        existing = conn.execute(
            "SELECT id FROM applicants WHERE user_id = ?",
            (current_user["id"],),
        ).fetchone()

        if existing is not None:
            conn.execute(
                """
                UPDATE applicants
                SET name = ?, email = ?, phone = ?, college = ?,
                    degree = ?, passout_year = ?, skills = ?
                WHERE user_id = ?
                """,
                (
                    payload.name,
                    current_user["email"],
                    payload.phone,
                    payload.college,
                    payload.degree,
                    payload.passout_year,
                    payload.skills,
                    current_user["id"],
                ),
            )
            conn.commit()
            app_id = existing["id"]
        else:
            cursor = conn.execute(
                """
                INSERT INTO applicants (
                    user_id, name, email, phone, college, degree, passout_year, skills
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    current_user["id"],
                    payload.name,
                    current_user["email"],
                    payload.phone,
                    payload.college,
                    payload.degree,
                    payload.passout_year,
                    payload.skills,
                ),
            )
            conn.commit()
            app_id = cursor.lastrowid

        row = conn.execute(
            """
            SELECT id, user_id, name, email, phone, college, degree,
                   passout_year, skills, resume_path, status, created_at
            FROM applicants
            WHERE id = ?
            """,
            (app_id,),
        ).fetchone()
        return dict(row)
    finally:
        conn.close()


@router.get("/my-application")
def get_my_application(current_user: dict = Depends(require_role("applicant"))):
    """Return the logged-in applicant's own application, or null if not submitted."""
    conn = get_connection()
    try:
        row = conn.execute(
            """
            SELECT id, user_id, name, email, phone, college, degree,
                   passout_year, skills, resume_path, status, created_at
            FROM applicants
            WHERE user_id = ?
            """,
            (current_user["id"],),
        ).fetchone()
        return dict(row) if row is not None else None
    finally:
        conn.close()
