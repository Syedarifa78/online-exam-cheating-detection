import SuspiciousReportModel from "../models/suspiciousreport.model.js";

/**
 * Generate suspicious reports after analysis
 */
export async function generateReports(exam_code, suspiciousStudents) {
  await SuspiciousReportModel.clearReportsByExam(exam_code);

  for (const s of suspiciousStudents) {
    await SuspiciousReportModel.createReport({
      exam_code,
      student_id: s.student_id,
      suspicion_score: s.suspicion_score,
      reason: s.reason
    });
  }
}

/**
 * Fetch suspicious reports for an exam (USED BY FRONTEND)
 */
export async function getReportsByExam(examCode) {
  return await SuspiciousReportModel.getReportsByExam(examCode);
}
