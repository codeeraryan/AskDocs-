# 📚 AskDocs

A Retrieval-Augmented Generation (RAG) based knowledge base chatbot that allows users to upload PDF documents and ask questions about their content.

Instead of relying solely on an LLM's built-in knowledge, AskDocs retrieves relevant information from uploaded documents using semantic search and provides context-aware answers.

---

## 🚀 Features

* 📄 Upload PDF documents
* ✂️ Automatic text chunking using LangChain
* 🧠 Generate embeddings for every chunk
* 🗂️ Store embeddings in ChromaDB
* 🔍 Semantic search using vector similarity
* 🤖 Local LLM inference with Ollama (Gemma 3)
* ⚡ Streaming responses
* 🏗️ Built completely in Node.js

---

## 🛠️ Tech Stack

### Backend

* Node.js
* Express.js

### AI & RAG

* LangChain
* Ollama
* Gemma 3
* Xenova/all-MiniLM-L6-v2 (Embeddings)

### Vector Database

* ChromaDB

### Infrastructure

* Docker

### File Processing

* Multer
* PDF Parser

---

# 🧠 How it Works

```
                Upload PDF
                     │
                     ▼
              Extract PDF Text
                     │
                     ▼
           Recursive Text Chunking
                     │
                     ▼
         Generate Embeddings (MiniLM)
                     │
                     ▼
          Store in ChromaDB (Docker)
                     │
──────────────────────────────────────────

              User asks a question
                     │
                     ▼
          Generate Query Embedding
                     │
                     ▼
      Retrieve Top-K Similar Chunks
                     │
                     ▼
      Build Context + Prompt Template
                     │
                     ▼
        Gemma 3 (Ollama Local LLM)
                     │
                     ▼
          Stream Answer to Client
```

---

# 📌 Project Evolution

This project was intentionally built in multiple stages to understand how Retrieval-Augmented Generation works internally.

### Version 1 (Manual Retrieval)

* PDF Upload
* Chunking
* Embeddings
* Stored vectors inside a JSON file
* Manual Cosine Similarity implementation
* Retrieved top matching chunks
* Sent context to LLM

### Version 2 (Current)

* Replaced JSON storage with ChromaDB
* Containerized ChromaDB using Docker
* Semantic vector search
* Local Gemma 3 through Ollama
* Streaming responses

---

# 📂 API Endpoints

## Upload PDF

```
POST /api/v1/pdfUpload
```

Uploads a PDF, extracts text, generates embeddings, and stores them in ChromaDB.

---

## Ask Questions

```
POST /api/v1/ask
```

Example Request

```json
{
  "question": "Why did George Kurian resign in June 2026?"
}
```

Example Response

```text
George Kurian resigned because the BJP chose not to renominate him to the Rajya Sabha.
```

---

# 💡 Why RAG?

Local language models have limited knowledge based on their training cutoff.

This project demonstrates how Retrieval-Augmented Generation allows an LLM to answer questions about documents containing newer information without retraining the model.

Pipeline:

```
Question
      │
      ▼
Embedding
      │
      ▼
ChromaDB Retrieval
      │
      ▼
Relevant Context
      │
      ▼
Gemma 3
      │
      ▼
Grounded Answer
```

---

# ▶️ Getting Started

## Clone the repository

```bash
git clone <repository-url>
cd AskDocs
```

## Install dependencies

```bash
npm install
```

## Start ChromaDB

```bash
docker run -d \
--name chromaDb \
-p 8000:8000 \
chromadb/chroma
```

## Pull Gemma 3

```bash
ollama pull gemma3
```

## Start Ollama

```bash
ollama serve
```

## Run the backend

```bash
npm start
```

---

# 📸 Demo

Add screenshots or a short demo video here.

Examples:

* PDF Upload
* Streaming Response
* ChromaDB Retrieval
* Architecture Diagram

---

# 🚧 Future Improvements

* Multi-document support
* Source citations
* Metadata filtering
* Conversation history
* Hybrid Search (BM25 + Vector Search)
* Re-ranking
* Advanced RAG techniques

---

# 👨‍💻 Author

**Aryan Pandey**

Backend Developer | React Native Developer | Exploring Generative AI & Retrieval-Augmented Generation

If you found this project interesting, feel free to ⭐ the repository!
