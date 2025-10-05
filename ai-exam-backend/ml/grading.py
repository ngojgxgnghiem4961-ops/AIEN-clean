"""Minimal rule-based grading stub."""
def simple_keyword_score(text: str, keywords, points: int) -> int:
    t = (text or "").lower()
    return points if any(k.lower() in t for k in keywords) else 0