# ⚖ LawSphere — AI Legal Document Assistant

A full-stack RAG app: upload legal PDFs → ask questions → get AI answers powered by Google Gemini.

---

## ✅ Prerequisites — Install These First

### 1. Java 21
Download from: https://www.oracle.com/java/technologies/downloads/#java21
- Choose: Windows → x64 Installer
- After install, verify in terminal: `java -version` (should show 21)

### 2. Maven 3.8+
Download from: https://maven.apache.org/download.cgi
- Download: apache-maven-3.x.x-bin.zip
- Extract to C:\Program Files\Apache\Maven
- Add to PATH: C:\Program Files\Apache\Maven\bin
- Verify: `mvn -version`

### 3. Node.js 18+ (includes npm)
Download from: https://nodejs.org → choose LTS version
- Verify: `node -v` and `npm -v`

### 4. VS Code Extensions (install from Extensions panel in VS Code)
- **Extension Pack for Java** (by Microsoft) — for Java/Spring Boot support
- **Spring Boot Extension Pack** (by VMware) — adds Spring Boot run buttons
- **ES7+ React/Redux/React-Native snippets** (by dsznajder) — for React
- **Prettier** (optional, for formatting)

---

## 🔑 Step 1 — Add Your Gemini API Key (ONLY change needed)

Open this file:
```
backend/src/main/resources/application.properties
```

Find this line and replace `YOUR_GEMINI_API_KEY` with your actual key:
```properties
gemini.api.key=YOUR_GEMINI_API_KEY
```

Get a free key at: https://aistudio.google.com/app/apikey
(Sign in with Google → Create API Key → Copy it)

---

## ▶ Step 2 — Run the Backend

Open a terminal in VS Code (Terminal → New Terminal):
```bash
cd backend
mvn spring-boot:run
```

Wait for: `Started LegalRagApplication` in the logs.
Backend runs at: **http://localhost:8080**

---

## ▶ Step 3 — Run the Frontend

Open a second terminal in VS Code:
```bash
cd frontend
npm install
npm start
```

Browser opens at: **http://localhost:3000**

---

## 🚀 How to Use

1. Go to **Upload** tab → select a legal PDF → click **Upload & Index**
   - Wait for "Document uploaded successfully" (may take 30–60 sec for large files)
2. Go to **Ask AI** tab → type your question → press Enter
3. LawSphere retrieves relevant clauses and Gemini answers from the document

---

## 📁 Project Structure

```
lawsphere/
├── backend/                    ← Spring Boot 3 + Java 21
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/project/legal_rag/
│       │   ├── LegalRagApplication.java
│       │   ├── config/CorsConfig.java
│       │   ├── controller/
│       │   │   ├── UploadController.java   POST /api/upload
│       │   │   └── ChatController.java     POST /api/chat
│       │   ├── service/
│       │   │   ├── PdfService.java         PDFBox text extraction
│       │   │   ├── ChunkService.java       500-char chunks, 100 overlap
│       │   │   ├── GeminiService.java      Embeddings + answers
│       │   │   ├── SimilarityService.java  Cosine similarity
│       │   │   ├── RetrievalService.java   Top-3 chunk retrieval
│       │   │   └── DocumentService.java    Upload pipeline
│       │   ├── entity/DocumentChunk.java
│       │   ├── repository/DocumentChunkRepository.java
│       │   └── dto/ ChatRequest/Response, UploadResponse
│       └── resources/application.properties  ← ADD YOUR KEY HERE
│
└── frontend/                   ← React 18
    ├── package.json
    ├── public/index.html
    └── src/
        ├── App.js
        ├── index.js / index.css
        ├── services/api.js
        ├── components/Navbar.js
        └── pages/
            ├── Home.js
            ├── Upload.js
            └── Chat.js
```

---

## ⚙ Configuration (application.properties)

| Property | Default | Description |
|---|---|---|
| `gemini.api.key` | `YOUR_GEMINI_API_KEY` | **Required** |
| `server.port` | `8080` | Backend port |
| `chunking.chunk-size` | `500` | Characters per chunk |
| `chunking.overlap` | `100` | Overlap between chunks |
| `cors.allowed-origins` | `http://localhost:3000` | Frontend URL |

---

## ⚠ Common Issues

| Problem | Fix |
|---|---|
| `Port 8080 already in use` | Stop any other Spring Boot app running |
| `403 / API key invalid` | Double-check your Gemini key in application.properties |
| `No text extracted` | Make sure your PDF has selectable text (not a scanned image) |
| `npm install fails` | Make sure Node 18+ is installed |
| `mvn not found` | Add Maven bin folder to your system PATH |

---

## 📝 Notes
- H2 is **in-memory** — documents are lost when backend restarts. Re-upload after each restart.
- Gemini free tier: ~15 requests/min. Large PDFs (50+ pages) may take 1–2 minutes to index.
