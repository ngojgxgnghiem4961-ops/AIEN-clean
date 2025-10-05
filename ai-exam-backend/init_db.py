import sqlite3, os

DB_PATH = os.path.join(os.path.dirname(__file__), "ai_exam.db")

def run_sql(cursor, path):
    with open(path, "r", encoding="utf-8") as f:
        cursor.executescript(f.read())

def main():
    conn = sqlite3.connect(DB_PATH)
    cur = conn.cursor()
    run_sql(cur, os.path.join(os.path.dirname(__file__), "models.sql"))
    run_sql(cur, os.path.join(os.path.dirname(__file__), "seed.sql"))
    conn.commit()
    conn.close()
    print(f"✓ Initialized DB at {DB_PATH}")

if __name__ == "__main__":
    main()