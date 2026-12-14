import os
from pathlib import Path
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent.parent.parent
ENV_PATH = BASE_DIR / ".env"
load_dotenv(dotenv_path=ENV_PATH)

JWT_SECRET: str = os.getenv("JWT_SECRET", "dev-fallback-secret-change-me")
TOKEN_MINUTES: int = int(os.getenv("TOKEN_MINUTES", "30"))
DATABASE_PATH: str = os.getenv("DATABASE_PATH", str(BASE_DIR / "hiring_portal.db"))
CORS_ORIGINS: list[str] = ["http://localhost:4200"]
