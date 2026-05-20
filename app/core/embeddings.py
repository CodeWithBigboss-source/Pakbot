from langchain_huggingface import HuggingFaceEmbeddings
from langchain_chroma import Chroma
from langchain_community.document_loaders import PyPDFLoader
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain.schema import Document
from dotenv import load_dotenv
import os
import uuid

load_dotenv()

CHROMA_DIR = os.getenv("CHROMA_DIR", "chroma_db")


def get_embeddings():
    return HuggingFaceEmbeddings(
        model_name="all-MiniLM-L6-v2",
        model_kwargs={"device": "cpu"}
    )


def load_and_chunk_pdf(file_path: str):
    pages = []

    # Strategy 1: pypdf with page limit (max 30 pages for speed)
    try:
        loader = PyPDFLoader(file_path)
        loaded = loader.load()
        # Only take pages that have actual text, max 30 pages
        text_pages = [p for p in loaded if p.page_content.strip()][:30]
        if text_pages:
            pages = text_pages
    except Exception:
        pass

    # Strategy 2: plain text fallback
    if not pages:
        try:
            with open(file_path, "r", encoding="utf-8", errors="ignore") as f:
                text = f.read().strip()
            if text:
                pages = [Document(page_content=text, metadata={"source": file_path})]
        except Exception:
            pass

    # Strategy 3: never return empty
    if not pages:
        pages = [Document(
            page_content="This document is scanned or image-based and cannot be read. Please use a text-based PDF.",
            metadata={"source": file_path}
        )]

    splitter = RecursiveCharacterTextSplitter(chunk_size=800, chunk_overlap=100)
    chunks = splitter.split_documents(pages)
    chunks = [c for c in chunks if c.page_content.strip()]

    if not chunks:
        chunks = [Document(
            page_content="Document could not be processed. Please use a text-based PDF.",
            metadata={"source": file_path}
        )]

    return chunks


def store_in_vectordb(chunks, collection_name: str):
    embeddings = get_embeddings()

    # Assign unique IDs to every chunk to avoid ChromaDB conflicts
    ids = [str(uuid.uuid4()) for _ in chunks]

    vectorstore = Chroma.from_documents(
        documents=chunks,
        embedding=embeddings,
        collection_name=collection_name,
        persist_directory=CHROMA_DIR,
        ids=ids
    )
    return vectorstore


def load_vectordb(collection_name: str):
    embeddings = get_embeddings()
    vectorstore = Chroma(
        collection_name=collection_name,
        embedding_function=embeddings,
        persist_directory=CHROMA_DIR
    )
    return vectorstore