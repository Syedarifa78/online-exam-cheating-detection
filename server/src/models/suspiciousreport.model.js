import pool from "../config/db.js";

const SuspiciousReportModel = {
  async createReport({ exam_code, student_id, suspicion_score, reason }) {
    const query = `
      INSERT INTO suspicious_reports
        (exam_code, student_id, suspicion_score, reason)
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `;

    const values = [
      exam_code,
      student_id,
      suspicion_score,
      reason ?? null
    ];

    const result = await pool.query(query, values);
    return result.rows[0];
  },

  async getReportsByExam(exam_code) {
    const query = `
      SELECT *
      FROM suspicious_reports
      WHERE exam_code = $1
      ORDER BY suspicion_score DESC
    `;

    const result = await pool.query(query, [exam_code]);
    return result.rows;
  },

  async clearReportsByExam(exam_code) {
    await pool.query(
      `DELETE FROM suspicious_reports WHERE exam_code = $1`,
      [exam_code]
    );
  }
};

export default SuspiciousReportModel;
