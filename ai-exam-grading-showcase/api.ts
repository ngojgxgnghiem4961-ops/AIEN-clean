// Simple API client for the Flask backend
// Reads base URL from Vite env (VITE_API_BASE) with a sensible default

const API_BASE = (import.meta as any).env?.VITE_API_BASE || 'http://127.0.0.1:5000';

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options?.headers || {}) },
    ...options,
  });
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;
  if (!res.ok) {
    throw new Error(data?.error || `Request failed: ${res.status}`);
  }
  return data as T;
}

export async function apiHealth(): Promise<{ status: string; time: string }>{
  return request('/api/health');
}

export async function apiSubmit(params: { student_id: number; exam_id: number; image_path?: string | null; ocr_text?: string | null; }): Promise<{ submission_id: number; submitted_at: string }>{
  return request('/api/submit', {
    method: 'POST',
    body: JSON.stringify(params),
  });
}

export async function apiGrade(params: { submission_id: number }): Promise<{ grade_id: number; score: number; details: unknown }>{
  return request('/api/grade', {
    method: 'POST',
    body: JSON.stringify(params),
  });
}

export async function apiStats(params: { exam_id: number }): Promise<{ avg_score: number | null; graded: number }>{
  const q = new URLSearchParams({ exam_id: String(params.exam_id) }).toString();
  return request(`/api/stats?${q}`);
}

export function getApiBase(): string {
  return API_BASE;
}


