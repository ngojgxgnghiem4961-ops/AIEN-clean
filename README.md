
# AI Exam Grading System

A lightweight prototype of an **AI-powered exam grading system**, combining computer vision, deep learning, and modern web technologies.  
Originally developed as a university innovation project, this system demonstrates how handwritten exam answers can be digitized and automatically graded.

---

## 📖 Product Introduction

**Goal**:  
To reduce manual grading effort for subjective handwritten exam answers, while improving fairness and efficiency.

**Key Features**:
- 📄 **OCR Recognition**: Detects and digitizes handwritten answers using pytesseract + CRNN stub.  
- 🤖 **Automated Grading**: Prototype scoring logic based on recognized text and keywords.  
- 🗄 **Database Storage**: Stores exams, students, submissions, and grading results in SQLite.  
- 🖥 **Frontend Showcase**: React + TypeScript interface for presenting results and system workflow.  
- 🔮 **Extended Exploration**: Experimental LLM post-processing (Qwen/DeepSeek) for semantic correction.

---

## 🚀 Usage Guide

### 1. Clone & Setup

```bash
git clone <your-repo-url>
cd <your-repo-folder>
```

### 2. Backend Setup (Flask + SQLite)

```bash
cd ai-exam-backend
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt

# Initialize database
python init_db.py

# Run server
python app.py
```
Backend runs at: **http://127.0.0.1:5000**  

**Endpoints:**
- `GET /api/health` → service check  
- `POST /api/submit` → submit answer  
- `POST /api/ocr` → OCR recognition (stub)  
- `POST /api/grade` → grade answer  
- `GET /api/stats?exam_id=1` → exam statistics  

---

### 3. Frontend Setup (React + Vite)

```bash
cd ai-exam-grading-showcase
npm install
npm run dev
```
Frontend runs at: **http://localhost:3000**  

---

### 4. One-Click Start (Optional)

Windows: double-click [`start-all.bat`](./start-all.bat)  
macOS/Linux: run  
```bash
chmod +x start-all.sh
./start-all.sh
```

This will automatically launch both backend and frontend.

---

## 🧩 Tech Stack
- **Backend**: Python, Flask, SQLite  
- **Frontend**: React, TypeScript, TailwindCSS, ECharts  
- **AI/ML**: PyTorch (CRNN stub), pytesseract, OpenCV  
- **Extensions**: LLM correction (Qwen/DeepSeek, optional)  

---

## 🏅 Recognition
- Built as a **course innovation project**  
- Received **Excellent rating** & selected for **Innovation Showcase**  

---

## 📥 Downloads

- Windows one-click launcher: [start-all.bat](./start-all.bat)  
- macOS/Linux one-click launcher: [start-all.sh](./start-all.sh)  
- Example database: [ai_exam.db](./ai-exam-backend/ai_exam.db)  

