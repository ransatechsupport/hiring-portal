# SHARED FILE - Students must not edit.
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core import config
from app.core.database import init_db
from app.modules.module1_auth.router import router as auth_router
from app.modules.module2_resume_parsing.router import router as resume_router
from app.modules.module3_skill_matching.router import router as matching_router
from app.modules.module4_status_tracker.router import router as status_router
from app.modules.module5_interviews.router import router as interviews_router
from app.modules.module6_search_export.router import router as search_router
from app.modules.module7_bulk_import.router import router as import_router


@asynccontextmanager
async def lifespan(_app: FastAPI):
    init_db()
    yield


app = FastAPI(
    title="Hiring Portal API",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=config.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(resume_router)
app.include_router(matching_router)
app.include_router(status_router)
app.include_router(interviews_router)
app.include_router(search_router)
app.include_router(import_router)


@app.get("/health")
def health_check():
    return {"status": "ok"}
