from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes import router
from app.db.database import engine
from app.db import models
import os

# Auto-create all MySQL tables on startup
models.Base.metadata.create_all(bind=engine)

# Create required folders if they don't exist
os.makedirs("uploads", exist_ok=True)
os.makedirs("chroma_db", exist_ok=True)

app = FastAPI(
    title="PakBot — RAG Document Intelligence",
    description="""
    ## Upload any PDF. Ask questions. Get accurate answers.
    
    Built with FastAPI + LangChain + ChromaDB + MySQL + Groq LLaMA3
    
    ### Endpoints:
    - **POST /upload** → Upload and process a PDF
    - **POST /chat** → Ask a question about a document  
    - **GET /documents** → List all uploaded documents
    - **GET /history/{id}** → View chat history
    """,
    version="1.0.0"
)

# Allow requests from any frontend (needed later)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router, prefix="/api/v1", tags=["PakBot"])


@app.get("/", tags=["Health"])
def root():
    return {
        "status": "running",
        "message": "Welcome to PakBot!",
        "docs_url": "http://localhost:8000/docs"
    }