import SimilarityEdgeModel from "../models/similarityedge.model.js";
import SuspiciousReportModel from "../models/suspiciousreport.model.js";

export async function detectCheating(exam_code) {
  // Clear old reports
  await SuspiciousReportModel.clearReportsByExam(exam_code);

  const edges = await SimilarityEdgeModel.getEdgesByExam(exam_code);

  const suspicionMap = {};

  edges.forEach(edge => {
    suspicionMap[edge.student_id_1] =
      (suspicionMap[edge.student_id_1] || 0) + edge.similarity_score;

    suspicionMap[edge.student_id_2] =
      (suspicionMap[edge.student_id_2] || 0) + edge.similarity_score;
  });

  for (const student_id in suspicionMap) {
    const score = suspicionMap[student_id];

    if (score >= 1.5) {
      await SuspiciousReportModel.createReport({
        exam_code,
        student_id,
        suspicion_score: score,
        reason: "High similarity with multiple students"
      });
    }
  }
}
