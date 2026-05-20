from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from app.api.routes import router
from app.db.database import engine
from app.db import models
import os

models.Base.metadata.create_all(bind=engine)
os.makedirs("uploads", exist_ok=True)
os.makedirs("chroma_db", exist_ok=True)

app = FastAPI(
    title="PakBot API",
    version="1.0.0",
    docs_url="/api/docs",       # move swagger to /api/docs
    redoc_url="/api/redoc"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── API routes ────────────────────────────────────────────────────────
app.include_router(router, prefix="/api/v1", tags=["PakBot"])

# ── Serve React static files ──────────────────────────────────────────
BUILD_DIR = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..", "..", "pakbot-ui", "build")
)

if os.path.exists(BUILD_DIR):
    # Serve JS/CSS/images from /static
    app.mount(
        "/static",
        StaticFiles(directory=os.path.join(BUILD_DIR, "static")),
        name="static"
    )

    # Serve React index.html for ALL non-API routes
    @app.get("/", include_in_schema=False)
    async def root():
        return FileResponse(os.path.join(BUILD_DIR, "index.html"))

    @app.get("/{full_path:path}", include_in_schema=False)
    async def serve_react(full_path: str):
        # Don't intercept API calls
        if full_path.startswith("api/"):
            return {"error": "Not found"}
        file_path = os.path.join(BUILD_DIR, full_path)
        if os.path.exists(file_path):
            return FileResponse(file_path)
        return FileResponse(os.path.join(BUILD_DIR, "index.html"))
else:
    @app.get("/")
    def root():
        return {
            "message": "Frontend not built. Run: cd pakbot-ui && npm run build"
        }