from fastapi import APIRouter, Depends
from app.core.dependencies import require_role

router = APIRouter(prefix="/search", tags=["Module 6 - Search & Export"])


@router.get("/ping")
def ping(_hr_user: dict = Depends(require_role("hr"))):
    """Placeholder endpoint to verify HR-only routing works."""
    return {"module": "search_export", "status": "placeholder"}
