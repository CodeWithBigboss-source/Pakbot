# 🤖 PakBot — RAG Document Intelligence

> Upload any PDF. Ask questions. Get accurate AI-powered answers grounded in your document.

![Python](https://img.shields.io/badge/Python-3.11-blue?style=flat-square)
![FastAPI](https://img.shields.io/badge/FastAPI-0.111-green?style=flat-square)
![React](https://img.shields.io/badge/React-18-61dafb?style=flat-square)
![Docker](https://img.shields.io/badge/Docker-ready-2496ed?style=flat-square)
![LangChain](https://img.shields.io/badge/LangChain-0.2-orange?style=flat-square)

## 🚀 What is PakBot?

PakBot is a production-ready AI chatbot that uses **Retrieval-Augmented Generation (RAG)** to answer questions from any uploaded PDF document. Unlike general AI chatbots, PakBot grounds every answer in your actual document — no hallucination.

**Built for the Pakistani market** with sample documents including university admission policies, HR handbooks, and AI/ML concept guides.

## ✨ Features

- 📄 Upload any text-based PDF and ask questions instantly
- 🎓 3 built-in sample documents — test without uploading anything
- 💬 Real-time chat interface with source citations
- 📚 Chat history saved per document
- 🔒 Answers grounded in document only — no hallucination
- 🐳 Fully Dockerized for one-command deployment

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| AI/RAG Pipeline | LangChain + ChromaDB + Groq LLaMA 3.1 |
| Embeddings | HuggingFace all-MiniLM-L6-v2 (runs locally) |
| Backend API | FastAPI + Python 3.11 |
| Database | MySQL + SQLAlchemy ORM |
| Frontend | React 18 |
| Deployment | Docker + Docker Compose |
| Version Control | Git + GitHub |

## 🧠 How RAG Works
INDEXING (on upload)
PDF → Extract Text → Split into Chunks → Embed → Store in ChromaDB
QUERYING (on question)
Question → Embed → Search ChromaDB → Get Top 3 Chunks
→ Inject into Prompt → Groq LLaMA 3.1 → Answer

## ⚙️ Local Setup (Without Docker)

### Prerequisites
- Python 3.11
- MySQL 8.0
- Node.js 18+
- Groq API key (free at console.groq.com)

### Steps

```bash
# 1. Clone the repo
git clone https://github.com/YOURUSERNAME/pakbot.git
cd pakbot

# 2. Create virtual environment
py -3.11 -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # Mac/Linux

# 3. Install Python dependencies
pip install -r requirements.txt

# 4. Set up environment variables
cp .env.example .env
# Edit .env — add your Groq API key and MySQL password

# 5. Create MySQL database
mysql -u root -p -e "CREATE DATABASE pakbot_db;"

# 6. Build React frontend
cd ../pakbot-ui
npm install
npm run build
cd ../pakbot

# 7. Run the app
uvicorn app.main:app --reload
```

Visit **http://localhost:8000** — full app, one terminal.

## 🐳 Docker Setup (Recommended)

```bash
# 1. Clone and configure
git clone https://github.com/CodeWithBigboss-source/pakbot.git
cd pakbot
cp .env.example .env
# Edit .env with your GROQ_API_KEY

# 2. Build and run
docker-compose up --build
```

Visit **http://localhost:8000**

## 📁 Project Structure

pakbot/
├── app/
│   ├── api/
│   │   └── routes.py        # FastAPI endpoints (upload, chat, history)
│   ├── core/
│   │   ├── rag.py           # RAG pipeline (LangChain + Groq)
│   │   └── embeddings.py    # Vector DB operations (ChromaDB)
│   ├── db/
│   │   ├── database.py      # MySQL connection (SQLAlchemy)
│   │   └── models.py        # DB table definitions
│   └── main.py              # App entry point + React serving
├── pakbot-ui/               # React frontend
│   └── src/App.js           # Main UI component
├── uploads/                 # Uploaded PDFs stored here
├── chroma_db/               # Vector embeddings stored here
├── .env.example             # Environment variables template
├── Dockerfile               # Container definition
├── docker-compose.yml       # Multi-service orchestration
└── requirements.txt         # Python dependencies

## 🔑 Environment Variables

```env
GROQ_API_KEY=your_groq_api_key_here
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=pakbot_db
UPLOAD_DIR=uploads
CHROMA_DIR=chroma_db
```

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/upload` | Upload and process a PDF |
| POST | `/api/v1/chat` | Ask a question about a document |
| GET | `/api/v1/documents` | List all uploaded documents |
| GET | `/api/v1/history/{id}` | Get chat history for a document |
| GET | `/api/docs` | Interactive Swagger API docs |

## 🎯 Why This Project?

This project demonstrates:
- **RAG architecture** — the most in-demand AI engineering skill in 2025-26
- **Production API design** — proper REST endpoints, error handling, Pydantic validation
- **Full-stack integration** — React frontend served from FastAPI backend
- **Database design** — relational MySQL for metadata + vector DB for embeddings
- **DevOps** — Docker containerization and docker-compose orchestration
- **Clean code** — modular structure, separation of concerns, environment management

## 👨‍💻 Author

**Malik Ahsan Nasar**  
BS Software Engineering — SZABIST  
AI/ML Engineer

---

*Built with ❤️ in Pakistan*