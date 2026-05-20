import { useState, useRef, useEffect } from "react";
import axios from "axios";

const API = "http://127.0.0.1:8000/api/v1";

const SAMPLE_DOCS = [
  {
    id: "sample_1",
    name: "SZABIST Admission Policy",
    description: "University rules, fee structure, admission criteria",
    icon: "🎓",
    content: `SZABIST ADMISSION POLICY 2024-2025

ELIGIBILITY CRITERIA
Undergraduate Programs:
- Minimum 50% marks in Intermediate (FSc/FA/ICS/ICom) or equivalent
- SZABIST Entry Test is mandatory for all programs
- BS Software Engineering requires FSc Pre-Engineering or ICS with minimum 60%
- BS Computer Science requires FSc Pre-Engineering or ICS with minimum 55%

Postgraduate Programs:
- Minimum 16 years of education (Bachelor degree)
- Minimum CGPA of 2.0/4.0 or 50% marks in Bachelor degree
- MS programs require relevant Bachelor degree in related field

FEE STRUCTURE
Undergraduate (per semester):
- Tuition Fee: PKR 85,000 - 95,000
- Admission Fee (one time): PKR 25,000
- Security Deposit (refundable): PKR 10,000
- Student Activity Fund: PKR 2,000

Postgraduate (per semester):
- Tuition Fee: PKR 95,000 - 110,000

SCHOLARSHIP POLICY
Merit Scholarships:
- 100% tuition fee waiver for top 1 position in entry test
- 50% tuition fee waiver for positions 2-5 in entry test
- 25% tuition fee waiver for students with 90%+ marks in Intermediate

Need-based Scholarships:
- Available for students with family income below PKR 50,000/month
- Application requires income certificate and supporting documents
- Committee reviews applications every semester

ACADEMIC RULES
- Minimum passing grade: C (50%)
- Minimum CGPA to continue: 2.0/4.0
- Maximum duration for BS: 6 years
- Maximum duration for MS: 4 years
- Attendance requirement: 75% minimum per subject
- Students below 75% attendance are not allowed to appear in final exams

GRADING SYSTEM
A  = 4.0 (85-100%)
B+ = 3.5 (80-84%)
B  = 3.0 (75-79%)
C+ = 2.5 (70-74%)
C  = 2.0 (65-69%)
D  = 1.0 (50-64%)
F  = 0.0 (Below 50%)`,
  },
  {
    id: "sample_2",
    name: "HR Policy Handbook",
    description: "Leave policies, working hours, employee benefits",
    icon: "🏢",
    content: `COMPANY HR POLICY HANDBOOK
TechCorp Pakistan Pvt. Ltd.

WORKING HOURS
- Standard working hours: 9:00 AM to 6:00 PM (Monday to Friday)
- Lunch break: 1:00 PM to 2:00 PM (1 hour)
- Total working hours per week: 40 hours
- Overtime is paid at 1.5x hourly rate for work beyond 40 hours/week
- Remote work is allowed up to 2 days per week after probation period

LEAVE POLICY
Annual Leave:
- 18 days per year for employees with less than 3 years experience
- 21 days per year for employees with 3-7 years experience
- 25 days per year for employees with more than 7 years experience
- Annual leave carries forward maximum 10 days to next year

Sick Leave:
- 10 days per year
- Medical certificate required for sick leave exceeding 3 consecutive days
- Unused sick leave is not carried forward or encashed

Casual Leave:
- 12 days per year
- Cannot be taken more than 3 consecutive days
- Requires supervisor approval 24 hours in advance

Maternity Leave:
- 16 weeks (4 months) fully paid maternity leave
- Can be taken 4 weeks before expected delivery date

Paternity Leave:
- 5 days paid paternity leave within 30 days of child birth

SALARY AND BENEFITS
- Salaries are paid on the last working day of each month
- Annual increment: minimum 10% based on performance review
- Performance bonus: up to 2 months salary based on annual KPIs
- Health insurance: Coverage for employee, spouse, and up to 3 children
- Provident fund: 8.33% of basic salary contributed by company

PROBATION PERIOD
- Standard probation: 3 months for all new employees
- Can be extended by 3 months if performance is unsatisfactory
- During probation: 15 days notice required for resignation

CODE OF CONDUCT
- Professional dress code required in office
- Zero tolerance for harassment of any kind
- Social media policy: Employees cannot share confidential company information
- Conflict of interest must be disclosed to HR immediately`,
  },
  {
    id: "sample_3",
    name: "AI/ML Concepts Guide",
    description: "Machine learning fundamentals and key concepts",
    icon: "🤖",
    content: `ARTIFICIAL INTELLIGENCE AND MACHINE LEARNING
A Beginner's Guide

WHAT IS MACHINE LEARNING?
Machine Learning (ML) is a subset of Artificial Intelligence where computers learn from data without being explicitly programmed. Instead of writing rules manually, we feed data to algorithms that learn patterns automatically.

Types of Machine Learning:
1. Supervised Learning: Learning from labeled data
   - The algorithm learns from input-output pairs
   - Examples: Email spam detection, house price prediction, image classification
   - Common algorithms: Linear Regression, Decision Trees, Random Forest, SVM

2. Unsupervised Learning: Finding patterns in unlabeled data
   - No predefined output labels
   - Examples: Customer segmentation, anomaly detection, topic modeling
   - Common algorithms: K-Means Clustering, DBSCAN, PCA

3. Reinforcement Learning: Learning through rewards and penalties
   - Agent interacts with environment to maximize reward
   - Examples: Game playing AI, robotics, self-driving cars
   - Common algorithms: Q-Learning, PPO, A3C

WHAT IS DEEP LEARNING?
Deep Learning uses Neural Networks with multiple layers (deep networks) to learn complex patterns. It is especially powerful for:
- Image recognition (Convolutional Neural Networks - CNN)
- Natural Language Processing (Transformers, BERT, GPT)
- Speech recognition (Recurrent Neural Networks - RNN)

WHAT IS RAG?
Retrieval-Augmented Generation (RAG) is a technique that combines:
1. Retrieval: Searching a knowledge base for relevant information
2. Generation: Using an LLM to generate answers based on retrieved context

RAG solves the problem of LLMs hallucinating (making up facts) by grounding answers in real documents.

Steps in RAG:
1. Document Loading: Load PDFs, text files, or web pages
2. Chunking: Split documents into smaller pieces (chunks)
3. Embedding: Convert chunks to numerical vectors representing meaning
4. Storage: Store vectors in a Vector Database (ChromaDB, Pinecone)
5. Retrieval: Find most similar chunks to user query
6. Generation: Feed retrieved chunks to LLM to generate answer

COMMON ML METRICS
- Accuracy: Percentage of correct predictions
- Precision: Of predicted positives, how many are actually positive
- Recall: Of actual positives, how many were correctly predicted
- F1 Score: Harmonic mean of Precision and Recall
- RMSE: Root Mean Square Error (for regression problems)
- ROC-AUC: Area Under ROC Curve (for classification problems)

POPULAR ML LIBRARIES IN PYTHON
- NumPy: Numerical computations and array operations
- Pandas: Data manipulation and analysis
- Scikit-learn: Traditional ML algorithms
- TensorFlow/Keras: Deep learning framework by Google
- PyTorch: Deep learning framework by Meta
- Matplotlib/Seaborn: Data visualization
- LangChain: Building LLM applications and RAG pipelines`,
  },
];

// ── Tiny helpers ────────────────────────────────────────────────────
function TypingDots() {
  return (
    <div style={{ display: "flex", gap: 4, alignItems: "center", padding: "12px 0" }}>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{
          width: 7, height: 7, borderRadius: "50%",
          background: "#00d4ff",
          animation: "bounce 1.2s infinite",
          animationDelay: `${i * 0.2}s`,
        }} />
      ))}
    </div>
  );
}

function SourceBadge({ text, index }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ marginTop: 4 }}>
      <button onClick={() => setOpen(!open)} style={{
        background: "rgba(0,212,255,0.1)", border: "1px solid rgba(0,212,255,0.3)",
        color: "#00d4ff", borderRadius: 6, padding: "2px 10px", fontSize: 11,
        cursor: "pointer", fontFamily: "inherit",
      }}>
        {open ? "▲" : "▼"} Source {index + 1}
      </button>
      {open && (
        <div style={{
          marginTop: 6, padding: "8px 12px", background: "rgba(0,212,255,0.05)",
          border: "1px solid rgba(0,212,255,0.15)", borderRadius: 8,
          fontSize: 12, color: "#8899aa", fontStyle: "italic", lineHeight: 1.6,
        }}>
          "{text}"
        </div>
      )}
    </div>
  );
}

// ── Main App ────────────────────────────────────────────────────────
export default function App() {
  const [documents, setDocuments] = useState([]);
  const [activeDoc, setActiveDoc] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [tab, setTab] = useState("samples"); // "samples" | "upload"
  const bottomRef = useRef(null);
  const fileRef = useRef(null);

  useEffect(() => {
    fetchDocuments();
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function fetchDocuments() {
    try {
      const res = await axios.get(`${API}/documents`);
      setDocuments(res.data);
    } catch {}
  }

  // Upload a real PDF file
  async function uploadFile(file) {
    if (!file || !file.name.endsWith(".pdf")) {
      alert("Please select a PDF file.");
      return;
    }
    setUploading(true);
    const form = new FormData();
    form.append("file", file);
    try {
      const res = await axios.post(`${API}/upload`, form);
      await fetchDocuments();
      selectDocument({ id: res.data.document_id, filename: res.data.filename });
      setMessages([{ role: "system", text: `✅ "${res.data.filename}" uploaded — ${res.data.chunks_created} chunks indexed. Ask me anything!` }]);
    } catch (e) {
      alert("Upload failed: " + (e.response?.data?.detail || e.message));
    }
    setUploading(false);
  }

  // Load a sample document (upload its text as a fake PDF via a blob)
  async function loadSample(sample) {
    setUploading(true);
    // Create a text blob and send it as a .pdf filename
    const blob = new Blob([sample.content], { type: "application/pdf" });
    const file = new File([blob], `${sample.id}.pdf`, { type: "application/pdf" });
    const form = new FormData();
    form.append("file", file);
    try {
      const res = await axios.post(`${API}/upload`, form);
      await fetchDocuments();
      selectDocument({ id: res.data.document_id, filename: sample.name });
      setMessages([{
        role: "system",
        text: `✅ Sample loaded: "${sample.name}" — ${res.data.chunks_created} chunks indexed.\n\nTry asking:\n• "What are the main topics covered?"\n• "Summarize the key points"\n• "What are the rules/policies mentioned?"`,
      }]);
    } catch (e) {
      alert("Failed to load sample: " + (e.response?.data?.detail || e.message));
    }
    setUploading(false);
  }

  function selectDocument(doc) {
    setActiveDoc(doc);
    setMessages([]);
  }

  async function sendMessage() {
    if (!input.trim() || !activeDoc || loading) return;
    const question = input.trim();
    setInput("");
    setMessages((m) => [...m, { role: "user", text: question }]);
    setLoading(true);
    try {
      const res = await axios.post(`${API}/chat`, {
        document_id: activeDoc.id,
        question,
      });
      setMessages((m) => [...m, {
        role: "bot",
        text: res.data.answer,
        sources: res.data.sources,
      }]);
    } catch (e) {
      setMessages((m) => [...m, {
        role: "bot",
        text: "❌ Error: " + (e.response?.data?.detail || e.message),
        sources: [],
      }]);
    }
    setLoading(false);
  }

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) uploadFile(file);
  };

  // ── Render ─────────────────────────────────────────────────────────
  return (
    <div style={{
      minHeight: "100vh", background: "#0a0f1a",
      fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
      color: "#e0e8f0", display: "flex", flexDirection: "column",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Space+Mono:wght@400;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #1e3a4a; border-radius: 4px; }
        @keyframes bounce { 0%,80%,100%{transform:translateY(0)} 40%{transform:translateY(-6px)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }
        .msg { animation: fadeUp 0.3s ease; }
        .send-btn:hover { background: #00b8d9 !important; }
        .doc-item:hover { background: rgba(0,212,255,0.08) !important; border-color: rgba(0,212,255,0.3) !important; }
        .sample-card:hover { border-color: rgba(0,212,255,0.4) !important; background: rgba(0,212,255,0.06) !important; }
        textarea:focus { outline: none; border-color: rgba(0,212,255,0.5) !important; }
      `}</style>

      {/* ── Header ── */}
      <header style={{
        padding: "16px 32px", borderBottom: "1px solid rgba(0,212,255,0.1)",
        background: "rgba(0,212,255,0.02)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: "linear-gradient(135deg,#00d4ff,#0077ff)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 18, fontWeight: 700,
          }}>P</div>
          <div>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 18, fontWeight: 700, color: "#fff", letterSpacing: -0.5 }}>
              PakBot
            </div>
            <div style={{ fontSize: 11, color: "#4a7a8a", letterSpacing: 1, textTransform: "uppercase" }}>
              RAG Document Intelligence
            </div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#00ff88", animation: "pulse 2s infinite" }} />
          <span style={{ fontSize: 12, color: "#4a7a8a" }}>Powered by LLaMA 3.1 + ChromaDB</span>
        </div>
      </header>

      <div style={{ display: "flex", flex: 1, overflow: "hidden", height: "calc(100vh - 69px)" }}>

        {/* ── Left Sidebar ── */}
        <aside style={{
          width: 300, borderRight: "1px solid rgba(0,212,255,0.08)",
          display: "flex", flexDirection: "column", overflow: "hidden",
          background: "rgba(255,255,255,0.01)",
        }}>
          {/* Tab switcher */}
          <div style={{ display: "flex", borderBottom: "1px solid rgba(0,212,255,0.08)" }}>
            {["samples", "upload", "history"].map((t) => (
              <button key={t} onClick={() => setTab(t)} style={{
                flex: 1, padding: "12px 0", border: "none", cursor: "pointer",
                fontFamily: "inherit", fontSize: 12, fontWeight: 500,
                textTransform: "uppercase", letterSpacing: 0.5,
                background: tab === t ? "rgba(0,212,255,0.08)" : "transparent",
                color: tab === t ? "#00d4ff" : "#4a7a8a",
                borderBottom: tab === t ? "2px solid #00d4ff" : "2px solid transparent",
                transition: "all 0.2s",
              }}>
                {t === "samples" ? "📚 Samples" : t === "upload" ? "📤 Upload" : "📋 History"}
              </button>
            ))}
          </div>

          <div style={{ flex: 1, overflowY: "auto", padding: 16 }}>

            {/* SAMPLES TAB */}
            {tab === "samples" && (
              <div>
                <p style={{ fontSize: 12, color: "#4a7a8a", marginBottom: 12, lineHeight: 1.5 }}>
                  Load a sample document to test PakBot instantly — no upload needed.
                </p>
                {SAMPLE_DOCS.map((s) => (
                  <div key={s.id} className="sample-card" onClick={() => !uploading && loadSample(s)}
                    style={{
                      padding: 14, marginBottom: 10, borderRadius: 10,
                      border: "1px solid rgba(0,212,255,0.15)",
                      cursor: uploading ? "wait" : "pointer",
                      background: "rgba(0,212,255,0.02)", transition: "all 0.2s",
                    }}>
                    <div style={{ fontSize: 22, marginBottom: 6 }}>{s.icon}</div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "#c8dde8", marginBottom: 4 }}>{s.name}</div>
                    <div style={{ fontSize: 11, color: "#4a7a8a", lineHeight: 1.4 }}>{s.description}</div>
                    <div style={{
                      marginTop: 8, fontSize: 11, color: "#00d4ff",
                      display: "flex", alignItems: "center", gap: 4,
                    }}>
                      {uploading ? "Loading..." : "Click to load →"}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* UPLOAD TAB */}
            {tab === "upload" && (
              <div>
                <p style={{ fontSize: 12, color: "#4a7a8a", marginBottom: 12, lineHeight: 1.5 }}>
                  Upload your own PDF to ask questions about it.
                </p>
                <div
                  onDrop={handleDrop}
                  onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                  onDragLeave={() => setDragOver(false)}
                  onClick={() => fileRef.current?.click()}
                  style={{
                    border: `2px dashed ${dragOver ? "#00d4ff" : "rgba(0,212,255,0.2)"}`,
                    borderRadius: 12, padding: "32px 16px", textAlign: "center",
                    cursor: "pointer", transition: "all 0.2s",
                    background: dragOver ? "rgba(0,212,255,0.05)" : "transparent",
                  }}>
                  <div style={{ fontSize: 32, marginBottom: 8 }}>📄</div>
                  <div style={{ fontSize: 13, color: "#c8dde8", marginBottom: 4 }}>
                    {uploading ? "Processing..." : "Drop PDF here"}
                  </div>
                  <div style={{ fontSize: 11, color: "#4a7a8a" }}>or click to browse</div>
                  <input ref={fileRef} type="file" accept=".pdf" style={{ display: "none" }}
                    onChange={(e) => uploadFile(e.target.files[0])} />
                </div>
              </div>
            )}

            {/* HISTORY TAB */}
            {tab === "history" && (
              <div>
                <p style={{ fontSize: 12, color: "#4a7a8a", marginBottom: 12 }}>
                  All uploaded documents
                </p>
                {documents.length === 0 ? (
                  <div style={{ fontSize: 12, color: "#2a4a5a", textAlign: "center", padding: 20 }}>
                    No documents yet
                  </div>
                ) : (
                  documents.map((d) => (
                    <div key={d.id} className="doc-item" onClick={() => selectDocument(d)}
                      style={{
                        padding: "10px 12px", marginBottom: 8, borderRadius: 8, cursor: "pointer",
                        border: `1px solid ${activeDoc?.id === d.id ? "rgba(0,212,255,0.4)" : "rgba(0,212,255,0.1)"}`,
                        background: activeDoc?.id === d.id ? "rgba(0,212,255,0.08)" : "transparent",
                        transition: "all 0.2s",
                      }}>
                      <div style={{ fontSize: 12, fontWeight: 500, color: "#c8dde8", marginBottom: 2 }}>
                        📄 {d.filename}
                      </div>
                      <div style={{ fontSize: 10, color: "#4a7a8a" }}>
                        ID: {d.id} · {new Date(d.uploaded_at).toLocaleDateString()}
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </aside>

        {/* ── Chat Area ── */}
        <main style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>

          {/* Active doc banner */}
          {activeDoc && (
            <div style={{
              padding: "10px 24px", borderBottom: "1px solid rgba(0,212,255,0.08)",
              background: "rgba(0,212,255,0.04)",
              display: "flex", alignItems: "center", gap: 10,
            }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#00ff88" }} />
              <span style={{ fontSize: 13, color: "#8ab8c8" }}>
                Chatting with: <strong style={{ color: "#fff" }}>{activeDoc.filename}</strong>
              </span>
            </div>
          )}

          {/* Messages */}
          <div style={{ flex: 1, overflowY: "auto", padding: "24px 32px" }}>
            {!activeDoc && (
              <div style={{ textAlign: "center", marginTop: "15vh" }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>🤖</div>
                <h2 style={{ fontFamily: "'Space Mono', monospace", fontSize: 24, color: "#fff", marginBottom: 8 }}>
                  Welcome to PakBot
                </h2>
                <p style={{ color: "#4a7a8a", fontSize: 14, maxWidth: 400, margin: "0 auto", lineHeight: 1.6 }}>
                  Load a sample document from the left panel or upload your own PDF to start asking questions.
                </p>
                <div style={{ marginTop: 24, display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                  {SAMPLE_DOCS.map((s) => (
                    <button key={s.id} onClick={() => { setTab("samples"); loadSample(s); }} style={{
                      padding: "8px 16px", borderRadius: 20,
                      border: "1px solid rgba(0,212,255,0.2)",
                      background: "rgba(0,212,255,0.05)", color: "#00d4ff",
                      cursor: "pointer", fontSize: 12, fontFamily: "inherit",
                    }}>
                      {s.icon} {s.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((m, i) => (
              <div key={i} className="msg" style={{
                marginBottom: 20,
                display: "flex",
                justifyContent: m.role === "user" ? "flex-end" : "flex-start",
              }}>
                {m.role !== "user" && (
                  <div style={{
                    width: 28, height: 28, borderRadius: 8, flexShrink: 0,
                    background: m.role === "system" ? "rgba(0,255,136,0.2)" : "linear-gradient(135deg,#00d4ff,#0077ff)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 13, marginRight: 10, marginTop: 2,
                  }}>
                    {m.role === "system" ? "✓" : "P"}
                  </div>
                )}
                <div style={{ maxWidth: "72%" }}>
                  <div style={{
                    padding: "12px 16px", borderRadius: m.role === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                    background: m.role === "user"
                      ? "linear-gradient(135deg,#0055aa,#003388)"
                      : m.role === "system"
                      ? "rgba(0,255,136,0.06)"
                      : "rgba(255,255,255,0.04)",
                    border: m.role === "user"
                      ? "none"
                      : `1px solid ${m.role === "system" ? "rgba(0,255,136,0.15)" : "rgba(0,212,255,0.1)"}`,
                    fontSize: 14, lineHeight: 1.6, whiteSpace: "pre-wrap", color: "#ddeeff",
                  }}>
                    {m.text}
                  </div>
                  {m.sources?.length > 0 && (
                    <div style={{ marginTop: 6, paddingLeft: 4 }}>
                      {m.sources.map((s, si) => <SourceBadge key={si} text={s} index={si} />)}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="msg" style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                <div style={{
                  width: 28, height: 28, borderRadius: 8, flexShrink: 0,
                  background: "linear-gradient(135deg,#00d4ff,#0077ff)",
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13,
                }}>P</div>
                <div style={{
                  padding: "8px 16px", borderRadius: "16px 16px 16px 4px",
                  background: "rgba(255,255,255,0.04)", border: "1px solid rgba(0,212,255,0.1)",
                }}>
                  <TypingDots />
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input area */}
          <div style={{
            padding: "16px 24px", borderTop: "1px solid rgba(0,212,255,0.08)",
            background: "rgba(255,255,255,0.01)",
          }}>
            {!activeDoc && (
              <div style={{ textAlign: "center", fontSize: 12, color: "#2a4a5a", marginBottom: 8 }}>
                Select a document first to start chatting
              </div>
            )}
            <div style={{ display: "flex", gap: 12, alignItems: "flex-end" }}>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
                placeholder={activeDoc ? "Ask anything about the document... (Enter to send)" : "Load a document first"}
                disabled={!activeDoc || loading}
                rows={1}
                style={{
                  flex: 1, padding: "12px 16px", borderRadius: 12, resize: "none",
                  background: "rgba(255,255,255,0.04)", border: "1px solid rgba(0,212,255,0.15)",
                  color: "#ddeeff", fontSize: 14, fontFamily: "inherit",
                  transition: "border-color 0.2s", lineHeight: 1.5,
                  opacity: !activeDoc ? 0.4 : 1,
                }}
              />
              <button className="send-btn" onClick={sendMessage} disabled={!activeDoc || loading || !input.trim()}
                style={{
                  padding: "12px 20px", borderRadius: 12, border: "none",
                  background: "#00d4ff", color: "#0a0f1a", fontWeight: 700,
                  cursor: (!activeDoc || loading || !input.trim()) ? "not-allowed" : "pointer",
                  fontSize: 14, fontFamily: "inherit", transition: "background 0.2s",
                  opacity: (!activeDoc || loading || !input.trim()) ? 0.5 : 1,
                }}>
                Send →
              </button>
            </div>
            <div style={{ fontSize: 11, color: "#2a4a5a", marginTop: 6, textAlign: "center" }}>
              Shift+Enter for new line · Answers grounded in document only
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}