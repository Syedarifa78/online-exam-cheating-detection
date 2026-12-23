// src/services/graph.service.js

import SimilarityEdgeModel from "../models/similarityedge.model.js";

/**
 * OPTIONAL: Only use this if NOT using analysis.service.js
 * Otherwise, leave it unused to avoid double writes
 */
export async function buildSimilarityGraph(exam_code, answers) {
  if (!Array.isArray(answers) || answers.length < 2) return;

  await SimilarityEdgeModel.deleteEdgesByExam(exam_code);

  for (let i = 0; i < answers.length; i++) {
    for (let j = i + 1; j < answers.length; j++) {
      const score = computeSimilarity(
        answers[i].answer_text,
        answers[j].answer_text
      );

      if (score < 0.75) continue;

      const studentA =
        answers[i].student_id ||
        answers[i].student ||
        answers[i].student_code;

      const studentB =
        answers[j].student_id ||
        answers[j].student ||
        answers[j].student_code;

      if (!studentA || !studentB || studentA === studentB) continue;

      await SimilarityEdgeModel.createEdge({
        exam_code,
        student_a: String(studentA),
        student_b: String(studentB),
        similarity_score: Number(score)
      });
    }
  }
}

/**
 * ✅ THIS IS THE CRITICAL FIX
 * Always return frontend-safe, normalized data
 */
export async function getGraphByExam(examCode) {
  try {
    const rows = await SimilarityEdgeModel.getEdgesByExam(examCode);

    if (!Array.isArray(rows)) return [];

    // 🔒 Normalize once, forever
    return rows.map(r => ({
      student_a: String(r.student_a),
      student_b: String(r.student_b),
      similarity_score: Number(r.similarity_score)
    }));
  } catch (err) {
    console.error("getGraphByExam failed:", err);
    return [];
  }
}
