# SHARED FILE - Students must not edit.
import sqlite3
from app.core import config
from app.models.schema import ALL_TABLES_SQL


def get_connection() -> sqlite3.Connection:
    """Open a SQLite connection with Row factory and foreign keys enabled."""
    conn = sqlite3.connect(config.DATABASE_PATH, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON;")
    return conn


def init_db() -> None:
    """Create all shared database tables on startup if they do not exist."""
    conn = get_connection()
    try:
        for statement in ALL_TABLES_SQL:
            conn.execute(statement)
        conn.commit()
    finally:
        conn.close()
