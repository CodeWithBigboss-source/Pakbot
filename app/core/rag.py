from langchain_groq import ChatGroq
from langchain.chains import RetrievalQA
from langchain.prompts import PromptTemplate
from app.core.embeddings import load_vectordb
from dotenv import load_dotenv
import os

load_dotenv()

GROQ_API_KEY = os.getenv("GROQ_API_KEY")

# This is the instruction we give the LLM
# We FORCE it to only use document context — no hallucination
PROMPT_TEMPLATE = """
You are PakBot, a helpful AI assistant.
Answer the question using ONLY the context provided below.
If the answer is not in the context, say exactly:
"I couldn't find that information in the uploaded document."
Do NOT make up answers or use outside knowledge.

Context:
{context}

Question: {question}

Answer:"""


def get_llm():
    """Initialize Groq's free LLaMA3 model"""
    return ChatGroq(
        api_key=GROQ_API_KEY,
        model_name="llama-3.1-8b-instant",
        temperature=0.2  # low = more factual, less creative
    )


def get_rag_chain(collection_name: str):
    """
    Build the full RAG pipeline:
    question → embed → search ChromaDB → get top 3 chunks
    → inject into prompt → LLM generates grounded answer
    """
    vectorstore = load_vectordb(collection_name)

    retriever = vectorstore.as_retriever(
        search_kwargs={"k": 3}  # retrieve top 3 most relevant chunks
    )

    prompt = PromptTemplate(
        template=PROMPT_TEMPLATE,
        input_variables=["context", "question"]
    )

    llm = get_llm()

    chain = RetrievalQA.from_chain_type(
        llm=llm,
        chain_type="stuff",        # "stuff" = put all chunks into one prompt
        retriever=retriever,
        chain_type_kwargs={"prompt": prompt},
        return_source_documents=True
    )
    return chain


def ask_question(collection_name: str, question: str):
    """Run RAG and return answer + source chunk previews"""
    chain = get_rag_chain(collection_name)
    result = chain.invoke({"query": question})
    answer = result["result"]
    # Return first 200 chars of each source chunk as proof of retrieval
    sources = [doc.page_content[:200] for doc in result["source_documents"]]
    return answer, sources