import requests, json

BASE = "http://127.0.0.1:5000"

print("Health:", requests.get(f"{BASE}/api/health").json())

sub = requests.post(f"{BASE}/api/submit", json={
    "student_id": 1,
    "exam_id": 1,
    "ocr_text": "Breadth-first search explores neighbors first. Overfitting occurs when model memorizes training data."
}).json()
print("Submission:", sub)

grade = requests.post(f"{BASE}/api/grade", json={"submission_id": sub["submission_id"]}).json()
print("Grade:", json.dumps(grade, indent=2, ensure_ascii=False))

stats = requests.get(f"{BASE}/api/stats", params={"exam_id": 1}).json()
print("Stats:", stats)