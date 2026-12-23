import apiClient from "./apiClient";

/**
 * Run full cheating analysis for an exam
 * (builds graph + detects cheating)
 */
export async function runExamAnalysis(examCode) {
  if (!examCode) throw new Error("Exam code is required");

  const response = await apiClient.get(
    `/api/analysis/${examCode}`
  );

  return response.data;
}

/**
 * Fetch suspicious student reports
 */
export async function fetchSuspiciousReports(examCode) {
  if (!examCode) throw new Error("Exam code is required");

  const response = await apiClient.get(
    `/api/analysis/reports/${examCode}`
  );

  return Array.isArray(response.data) ? response.data : [];
}

/**
 * Fetch similarity graph edges
 */
export async function fetchSimilarityGraph(examCode) {
  if (!examCode) throw new Error("Exam code is required");

  const response = await apiClient.get(
    `/api/graph/${examCode}`
  );

  // 🔒 frontend-safe
  return Array.isArray(response.data) ? response.data : [];
}
