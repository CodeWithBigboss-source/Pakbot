from fastapi import APIRouter, UploadFile, File, HTTPException, Depends
from sqlalchemy.orm import Session
from pydantic import BaseModel
from app.db.database import get_db
from app.db.models import Document, ChatHistory
from app.core.embeddings import load_and_chunk_pdf, store_in_vectordb
from app.core.rag import ask_question
import os
import shutil
from dotenv import load_dotenv

load_dotenv()

router = APIRouter()
UPLOAD_DIR = os.getenv("UPLOAD_DIR", "uploads")


# ── Pydantic schemas (request/response shapes) ────────────────────────
class QuestionRequest(BaseModel):
    document_id: int
    question: str


class QuestionResponse(BaseModel):
    answer: str
    sources: list[str]
    document_id: int


# ── ENDPOINT 1: Upload PDF ────────────────────────────────────────────
@router.post("/upload", summary="Upload a PDF and process it for RAG")
async def upload_document(
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    if not file.filename.endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are allowed")

    # Save PDF to uploads/ folder
    file_path = os.path.join(UPLOAD_DIR, file.filename)
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # Unique collection name per document (used to identify in ChromaDB)
    collection_name = "doc_" + file.filename.replace(".", "_").replace(" ", "_")

    # RAG Phase 1: chunk the PDF and store embeddings
    chunks = load_and_chunk_pdf(file_path)
    store_in_vectordb(chunks, collection_name)

    # Save document record to MySQL
    doc = Document(
        filename=file.filename,
        file_path=file_path,
        collection_name=collection_name
    )
    db.add(doc)
    db.commit()
    db.refresh(doc)

    return {
        "message": "Document uploaded and processed successfully",
        "document_id": doc.id,
        "filename": doc.filename,
        "chunks_created": len(chunks)
    }


# ── ENDPOINT 2: Ask a Question ────────────────────────────────────────
@router.post("/chat", response_model=QuestionResponse, summary="Ask a question about a document")
async def chat(
    request: QuestionRequest,
    db: Session = Depends(get_db)
):
    # Verify document exists in MySQL
    doc = db.query(Document).filter(Document.id == request.document_id).first()
    if not doc:
        raise HTTPException(status_code=404, detail="Document not found. Upload it first.")

    # RAG Phase 2: retrieve + generate
    answer, sources = ask_question(doc.collection_name, request.question)

    # Save this Q&A to MySQL chat history
    chat_entry = ChatHistory(
        document_id=request.document_id,
        question=request.question,
        answer=answer
    )
    db.add(chat_entry)
    db.commit()

    return QuestionResponse(
        answer=answer,
        sources=sources,
        document_id=request.document_id
    )


# ── ENDPOINT 3: List All Documents ───────────────────────────────────
@router.get("/documents", summary="List all uploaded documents")
async def get_documents(db: Session = Depends(get_db)):
    docs = db.query(Document).all()
    return [
        {
            "id": d.id,
            "filename": d.filename,
            "uploaded_at": d.uploaded_at
        }
        for d in docs
    ]


# ── ENDPOINT 4: Chat History ──────────────────────────────────────────
@router.get("/history/{document_id}", summary="Get chat history for a document")
async def get_history(document_id: int, db: Session = Depends(get_db)):
    history = db.query(ChatHistory).filter(
        ChatHistory.document_id == document_id
    ).order_by(ChatHistory.asked_at.desc()).all()

    if not history:
        return {"message": "No chat history found for this document"}

    return [
        {
            "question": h.question,
            "answer": h.answer,
            "asked_at": h.asked_at
        }
        for h in history
    ]