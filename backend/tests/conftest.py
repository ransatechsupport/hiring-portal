import pytest
from fastapi.testclient import TestClient

from app.core import config
from app.core.database import get_connection, init_db
from app.core.security import hash_password
from app.main import app


@pytest.fixture()
def client(tmp_path, monkeypatch):
    """Provide a TestClient backed by a fresh temporary SQLite database."""
    db_file = tmp_path / "test_hiring_portal.db"
    monkeypatch.setattr(config, "DATABASE_PATH", str(db_file))
    monkeypatch.setattr(config, "JWT_SECRET", "test-secret-key-for-pytest")
    monkeypatch.setattr(config, "TOKEN_MINUTES", 30)

    init_db()

    # Seed one HR user directly in the test DB for HR role tests
    conn = get_connection()
    try:
        conn.execute(
            """
            INSERT INTO users (name, email, password_hash, role)
            VALUES (?, ?, ?, 'hr')
            """,
            ("Test HR", "hr@test.com", hash_password("Hr@12345")),
        )
        conn.commit()
    finally:
        conn.close()

    with TestClient(app) as test_client:
        yield test_client
