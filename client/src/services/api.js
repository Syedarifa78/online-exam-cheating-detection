const BASE_URL = "http://localhost:5001/api";

const DEFAULT_HEADERS = {
  "Content-Type": "application/json",
  Authorization: "admin-secret-key"
};

async function request(endpoint, options = {}) {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    headers: DEFAULT_HEADERS,
    ...options
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || "API request failed");
  }

  return response.json();
}

/* =======================
   ANALYSIS
======================= */

export async function runExamAnalysis(examCode) {
  return request(`/analysis/${examCode}`, {
    method: "GET"
  });
}

export async function fetchSimilarityGraph(examCode) {
  return request(`/graph/${examCode}`, {
    method: "GET"
  });
}

export async function fetchSuspiciousReports(examCode) {
  return request(`/reports/${examCode}`, {
    method: "GET"
  });
}

/* =======================
   STUDENTS  ✅ FIX
======================= */

export async function fetchStudentsByExam(examCode) {
  return request(`/students/${examCode}`, {
    method: "GET"
  });
}

/* =======================
   EXAMS (optional / future)
======================= */

export async function fetchExams() {
  return request(`/exams`, {
    method: "GET"
  });
}
