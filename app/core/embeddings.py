from langchain_huggingface import HuggingFaceEmbeddings
from langchain_chroma import Chroma
from langchain_community.document_loaders import PyPDFLoader
from langchain.text_splitter import RecursiveCharacterTextSplitter
from dotenv import load_dotenv
import os

load_dotenv()

CHROMA_DIR = os.getenv("CHROMA_DIR", "chroma_db")


def get_embeddings():
    """Load free local embedding model — downloads once, runs offline after"""
    return HuggingFaceEmbeddings(
        model_name="all-MiniLM-L6-v2",
        model_kwargs={"device": "cpu"}
    )


def load_and_chunk_pdf(file_path: str):
    """
    Phase 1 of RAG: Load PDF text and split into overlapping chunks.
    chunk_size=500  → each chunk is ~500 characters
    chunk_overlap=50 → chunks share 50 chars so context isn't lost at edges
    """
    loader = PyPDFLoader(file_path)
    pages = loader.load()

    splitter = RecursiveCharacterTextSplitter(
        chunk_size=500,
        chunk_overlap=50
    )
    chunks = splitter.split_documents(pages)
    return chunks


def store_in_vectordb(chunks, collection_name: str):
    """
    Phase 1 continued: Convert chunks → embedding vectors → store in ChromaDB
    Each chunk becomes a vector (list of numbers representing meaning)
    """
    embeddings = get_embeddings()
    vectorstore = Chroma.from_documents(
        documents=chunks,
        embedding=embeddings,
        collection_name=collection_name,
        persist_directory=CHROMA_DIR
    )
    return vectorstore


def load_vectordb(collection_name: str):
    """Load an existing vector store from disk for querying"""
    embeddings = get_embeddings()
    vectorstore = Chroma(
        collection_name=collection_name,
        embedding_function=embeddings,
        persist_directory=CHROMA_DIR
    )
    return vectorstore