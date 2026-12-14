from fastapi import APIRouter, Depends
from app.core.dependencies import require_role

router = APIRouter(prefix="/matching", tags=["Module 3 - Skill Matching"])


@router.get("/ping")
def ping(_hr_user: dict = Depends(require_role("hr"))):
    """Placeholder endpoint to verify HR-only routing works."""
    return {"module": "skill_matching", "status": "placeholder"}
