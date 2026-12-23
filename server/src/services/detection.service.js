import SimilarityEdgeModel from "../models/similarityedge.model.js";

export function detectSuspiciousStudents(edges) {
  const suspicionMap = {};

  edges.forEach(edge => {
    suspicionMap[edge.student_id_1] =
      (suspicionMap[edge.student_id_1] || 0) + edge.similarity_score;

    suspicionMap[edge.student_id_2] =
      (suspicionMap[edge.student_id_2] || 0) + edge.similarity_score;
  });

  return Object.entries(suspicionMap)
    .filter(([_, score]) => score >= 1.5)
    .map(([student_id, score]) => ({
      student_id,
      suspicion_score: score,
      reason: "High similarity with multiple peers"
    }));
}
