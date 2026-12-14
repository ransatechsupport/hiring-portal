from fastapi import APIRouter, Depends
from app.core.dependencies import require_role

router = APIRouter(prefix="/import", tags=["Module 7 - Bulk Import"])


@router.get("/ping")
def ping(_hr_user: dict = Depends(require_role("hr"))):
    """Placeholder endpoint to verify HR-only routing works."""
    return {"module": "bulk_import", "status": "placeholder"}
