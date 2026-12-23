import AnswerModel from "../models/answer.model.js";
import SimilarityEdgeModel from "../models/similarityedge.model.js";
import SuspiciousReportModel from "../models/suspiciousreport.model.js";

import { runSimilarityWorker } from "../workers/similarity.worker.js";
import { SUSPICION_SCORE_THRESHOLD } from "../utils/thresholdUtils.js";
import { calculateSuspicionScores } from "../utils/graphTraversal.js";

/**
 * Main cheating analysis pipeline (FINAL & CORRECT)
 */
export async function analyzeExam(exam_code) {
  // 1️⃣ Fetch answers
  const answers = await AnswerModel.getAnswersByExam(exam_code);

  if (!Array.isArray(answers) || answers.length < 2) {
    return {
      exam_code,
      total_answers: answers?.length || 0,
      total_edges: 0,
      suspicious_students: 0,
      message: "Not enough answers to analyze"
    };
  }

  // 2️⃣ Normalize + sanitize answers
  const preparedAnswers = answers
    .filter(
      a =>
        a &&
        typeof a.answer_text === "string" &&
        (a.student_id || a.student || a.student_code)
    )
    .map(a => ({
      student_id: String(a.student_id || a.student || a.student_code),
      tokens: a.answer_text
        .toLowerCase()
        .replace(/[^a-z\s]/g, "")
        .split(/\s+/)
        .filter(Boolean)
    }));

  if (preparedAnswers.length < 2) {
    return {
      exam_code,
      total_answers: preparedAnswers.length,
      total_edges: 0,
      suspicious_students: 0,
      message: "Not enough valid answers to analyze"
    };
  }

  // 3️⃣ Reset previous analysis (SAFE)
  await SuspiciousReportModel.clearReportsByExam(exam_code);
  await SimilarityEdgeModel.deleteEdgesByExam(exam_code);

  // 4️⃣ Run similarity worker
  let similarityResults = [];
  try {
    similarityResults = runSimilarityWorker(preparedAnswers);
  } catch (err) {
    console.error("Similarity worker failed:", err);
    similarityResults = [];
  }

  // 5️⃣ STORE **ALL** SIMILARITY EDGES (IMPORTANT FIX)
  const validEdges = [];

  for (const edge of similarityResults) {
    const studentA = edge?.student_id_1 ?? edge?.studentA ?? null;
    const studentB = edge?.student_id_2 ?? edge?.studentB ?? null;
    const score = Number(edge?.similarity_score ?? 0);

    if (!studentA || !studentB) continue;
    if (studentA === studentB) continue;
    if (Number.isNaN(score)) continue;

    const saved = await SimilarityEdgeModel.createEdge({
      exam_code,
      student_a: String(studentA),
      student_b: String(studentB),
      similarity_score: score
    });

    if (saved) validEdges.push(saved);
  }

  // 6️⃣ Graph traversal (score aggregation)
  const suspicionScores =
    validEdges.length > 0
      ? calculateSuspicionScores(validEdges)
      : {};

  // 7️⃣ Generate suspicious reports (THRESHOLD APPLIED HERE ONLY)
  let suspiciousCount = 0;

  for (const [student_id, score] of Object.entries(suspicionScores)) {
    if (score >= SUSPICION_SCORE_THRESHOLD) {
      suspiciousCount++;

      await SuspiciousReportModel.createReport({
        exam_code,
        student_id,
        suspicion_score: score,
        reason: "High similarity with multiple students"
      });
    }
  }

  // 8️⃣ Final response
  return {
    exam_code,
    total_answers: preparedAnswers.length,
    total_edges: validEdges.length,
    suspicious_students: suspiciousCount,
    message: "Cheating analysis completed successfully"
  };
}
