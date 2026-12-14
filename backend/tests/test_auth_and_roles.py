import pytest
from app.core.database import get_connection


PLACEHOLDER_PINGS = [
    ("/resume/ping", "resume_parsing"),
    ("/matching/ping", "skill_matching"),
    ("/status/ping", "status_tracker"),
    ("/interviews/ping", "interviews"),
    ("/search/ping", "search_export"),
    ("/import/ping", "bulk_import"),
]


def register_and_login(client, name="Test User", email="user@example.com", password="Password@123"):
    reg_res = client.post(
        "/auth/register",
        json={"name": name, "email": email, "password": password},
    )
    assert reg_res.status_code == 201
    login_res = client.post(
        "/auth/login",
        json={"email": email, "password": password},
    )
    assert login_res.status_code == 200
    return login_res.json()


def login_hr(client):
    res = client.post(
        "/auth/login",
        json={"email": "hr@test.com", "password": "Hr@12345"},
    )
    assert res.status_code == 200
    return res.json()


def test_register_then_login_works(client):
    data = register_and_login(client, "Alice Test", "alice@example.com", "Secret@123")
    assert "token" in data
    assert data["role"] == "applicant"
    assert data["name"] == "Alice Test"

    me_res = client.get(
        "/auth/me",
        headers={"Authorization": f"Bearer {data['token']}"},
    )
    assert me_res.status_code == 200
    me = me_res.json()
    assert me["email"] == "alice@example.com"
    assert me["role"] == "applicant"


def test_wrong_password_gives_generic_error(client):
    register_and_login(client, "Bob Test", "bob@example.com", "Secret@123")
    res = client.post(
        "/auth/login",
        json={"email": "bob@example.com", "password": "WrongPassword"},
    )
    assert res.status_code == 401
    assert res.json()["detail"] == "Invalid email or password"


def test_duplicate_email_gives_409(client):
    register_and_login(client, "Carol Test", "carol@example.com", "Secret@123")
    dup = client.post(
        "/auth/register",
        json={"name": "Carol Again", "email": "carol@example.com", "password": "Secret@123"},
    )
    assert dup.status_code == 409


def test_no_token_gives_401_on_me(client):
    res = client.get("/auth/me")
    assert res.status_code == 401


def test_applicant_calling_hr_applicants_gives_403(client):
    applicant = register_and_login(client, "Dan Test", "dan@example.com", "Secret@123")
    res = client.get(
        "/auth/hr/applicants",
        headers={"Authorization": f"Bearer {applicant['token']}"},
    )
    assert res.status_code == 403


def test_hr_calling_hr_applicants_gets_list(client):
    hr = login_hr(client)
    res = client.get(
        "/auth/hr/applicants",
        headers={"Authorization": f"Bearer {hr['token']}"},
    )
    assert res.status_code == 200
    assert isinstance(res.json(), list)


def test_applicant_cannot_register_as_hr(client):
    res = client.post(
        "/auth/register",
        json={
            "name": "Sneaky User",
            "email": "sneaky@example.com",
            "password": "Password@123",
            "role": "hr",
        },
    )
    assert res.status_code == 201
    assert res.json()["role"] == "applicant"


def test_phone_with_9_digits_is_rejected_in_apply(client):
    applicant = register_and_login(client, "Eve Test", "eve@example.com", "Secret@123")
    res = client.post(
        "/auth/apply",
        headers={"Authorization": f"Bearer {applicant['token']}"},
        json={
            "name": "Eve Test",
            "phone": "123456789",
            "college": "Test College",
            "degree": "B.Tech",
            "passout_year": 2026,
            "skills": "Python, SQL",
        },
    )
    assert res.status_code == 422


def test_valid_apply_and_my_application(client):
    applicant = register_and_login(client, "Frank Test", "frank@example.com", "Secret@123")
    headers = {"Authorization": f"Bearer {applicant['token']}"}

    res = client.post(
        "/auth/apply",
        headers=headers,
        json={
            "name": "Frank Test",
            "phone": "9876543210",
            "college": "Test College",
            "degree": "B.Tech CSE",
            "passout_year": 2026,
            "skills": "Python, FastAPI",
        },
    )
    assert res.status_code == 200
    assert res.json()["phone"] == "9876543210"

    my_res = client.get("/auth/my-application", headers=headers)
    assert my_res.status_code == 200
    assert my_res.json()["college"] == "Test College"


@pytest.mark.parametrize("endpoint,module_name", PLACEHOLDER_PINGS)
def test_placeholder_ping_hr_allowed_applicant_forbidden(client, endpoint, module_name):
    hr = login_hr(client)
    applicant = register_and_login(client, "Grace Test", "grace@example.com", "Secret@123")

    hr_res = client.get(endpoint, headers={"Authorization": f"Bearer {hr['token']}"})
    assert hr_res.status_code == 200
    assert hr_res.json() == {"module": module_name, "status": "placeholder"}

    app_res = client.get(endpoint, headers={"Authorization": f"Bearer {applicant['token']}"})
    assert app_res.status_code == 403


def test_database_stores_hashed_passwords_not_plain_text(client):
    raw_password = "MyPlainPassword123"
    register_and_login(client, "Hash Check", "hash@example.com", raw_password)

    conn = get_connection()
    try:
        row = conn.execute(
            "SELECT password_hash FROM users WHERE email = ?",
            ("hash@example.com",),
        ).fetchone()
    finally:
        conn.close()

    assert row is not None
    stored_hash = row["password_hash"]
    assert stored_hash != raw_password
    assert stored_hash.startswith("$2b$") or stored_hash.startswith("$2a$")
