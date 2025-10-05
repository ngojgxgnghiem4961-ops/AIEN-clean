from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3, os, json, datetime

DB_PATH = os.path.join(os.path.dirname(__file__), "ai_exam.db")

app = Flask(__name__)
CORS(app)

def dict_factory(cursor, row):
    return {col[0]: row[idx] for idx, col in enumerate(cursor.description)}

def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = dict_factory
    return conn

@app.get("/api/health")
def health():
    return {"status": "ok", "time": datetime.datetime.utcnow().isoformat()}

@app.post("/api/submit")
def submit():
    data = request.get_json(force=True)
    student_id = data.get("student_id")
    exam_id = data.get("exam_id")
    image_path = data.get("image_path")  # optional for now
    ocr_text = data.get("ocr_text")      # you can send raw text for quick tests
    now = datetime.datetime.utcnow().isoformat()

    if not (student_id and exam_id):
        return {"error": "student_id and exam_id are required"}, 400

    with get_db() as conn:
        cur = conn.cursor()
        cur.execute(
            "INSERT INTO submissions (student_id, exam_id, image_path, ocr_text, submitted_at) VALUES (?,?,?,?,?)",
            (student_id, exam_id, image_path, ocr_text, now)
        )
        sub_id = cur.lastrowid
        conn.commit()
    return {"submission_id": sub_id, "submitted_at": now}

@app.post("/api/ocr")
def ocr_stub():
    # placeholder OCR: echo mock text or a default string
    payload = request.get_json(force=True) or {}
    mocked_text = payload.get("mock_text") or "Overfitting occurs when model memorizes training data."
    return {"text": mocked_text}

@app.post("/api/grade")
def grade():
    data = request.get_json(force=True)
    submission_id = data.get("submission_id")
    if not submission_id:
        return {"error": "submission_id required"}, 400

    with get_db() as conn:
        cur = conn.cursor()
        cur.execute("SELECT * FROM submissions WHERE id=?", (submission_id,))
        sub = cur.fetchone()
        if not sub:
            return {"error": "submission not found"}, 404

        cur.execute("SELECT * FROM questions WHERE exam_id=? ORDER BY number", (sub["exam_id"],))
        questions = cur.fetchall()

        # naive keyword scoring
        text = (sub.get("ocr_text") or "").lower()
        score = 0
        details = []
        for q in questions:
            # use first 2 words of the answer as crude keywords
            kw = q["answer_text"].split()[0:2]
            hit = any(k.lower() in text for k in kw)
            got = q["points"] if hit else 0
            score += got
            details.append({"question": q["number"], "points": got, "rule": "naive keyword"})

        now = datetime.datetime.utcnow().isoformat()
        cur.execute(
            "INSERT INTO grades (submission_id, score, details_json, graded_at) VALUES (?,?,?,?)",
            (submission_id, score, json.dumps(details, ensure_ascii=False), now)
        )
        grade_id = cur.lastrowid
        conn.commit()

    return {"grade_id": grade_id, "score": score, "details": details}

@app.get("/api/stats")
def stats():
    exam_id = request.args.get("exam_id", type=int)
    if not exam_id:
        return {"error": "exam_id required"}, 400

    with get_db() as conn:
        cur = conn.cursor()
        cur.execute("""
            SELECT AVG(g.score) as avg_score, COUNT(g.id) as graded
            FROM grades g
            JOIN submissions s ON s.id = g.submission_id
            WHERE s.exam_id = ?
        """, (exam_id,))
        row = cur.fetchone() or {"avg_score": None, "graded": 0}
    return row

if __name__ == "__main__":
    app.run(debug=True)