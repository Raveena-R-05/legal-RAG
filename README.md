# LawSphere – AI-Powered Legal Document Assistant

## Overview

LawSphere is a Retrieval-Augmented Generation (RAG) based legal document assistant that allows users to upload legal PDF documents, extract and process their content, and prepare the documents for AI-powered question answering.

The application uses a React frontend and Spring Boot backend to manage document uploads, text extraction, chunking, and AI integration.

---

## Features

* Upload legal PDF documents
* Extract text using Apache PDFBox
* Automatic document chunking
* Store processed document chunks in H2 Database
* Gemini API integration for AI-powered responses
* Modern React-based user interface
* Spring Boot REST APIs

---

## Technology Stack

### Frontend

* React.js
* Axios
* React Router

### Backend

* Spring Boot
* Java 21
* Maven

### Database

* H2 Database

### AI & Document Processing

* Google Gemini API
* Apache PDFBox

---

## Project Architecture

User Uploads PDF

↓

React Frontend

↓

Spring Boot REST API

↓

PDFBox Text Extraction

↓

Chunk Generation

↓

H2 Database Storage

↓

Gemini API Integration

↓

AI Response Generation

---

## Workflow

### Document Upload

1. User uploads a PDF document.
2. Backend receives the file.
3. PDFBox extracts text from the document.
4. Text is split into smaller chunks.
5. Processed chunks are stored for retrieval.

### AI Query Processing

1. User asks a question.
2. Relevant document content is retrieved.
3. Context is sent to Gemini API.
4. AI-generated response is returned to the user.

---

## Folder Structure

lawsphere/

├── backend/

│ ├── controller/

│ ├── service/

│ ├── repository/

│ ├── entity/

│ └── resources/

│

├── frontend/

│ ├── src/

│ │ ├── components/

│ │ ├── pages/

│ │ └── services/

│

└── README.md

---

## Installation

### Backend

```bash
cd backend
mvn spring-boot:run
```

Backend runs on:

```text
http://localhost:8080
```

### Frontend

```bash
cd frontend
npm install
npm start
```

Frontend runs on:

```text
http://localhost:3000
```

---

## Configuration

Update the Gemini API key in:

```properties
backend/src/main/resources/application.properties
```

```properties
gemini.api.key=YOUR_GEMINI_API_KEY
```

---

## Learning Outcomes

* Built a full-stack application using React and Spring Boot.
* Implemented PDF text extraction using Apache PDFBox.
* Developed document chunking logic for RAG systems.
* Integrated external AI services using REST APIs.
* Designed RESTful backend services and frontend API communication.

---

## Future Enhancements

* PostgreSQL integration
* Vector database support
* Advanced semantic search
* Authentication and user management
* Cloud deployment using AWS or Render

---

## Author

Raveena R

Final Year CSBS Student
