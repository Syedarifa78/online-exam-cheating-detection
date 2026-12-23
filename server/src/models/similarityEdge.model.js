import pool from "../config/db.js";

const SimilarityEdgeModel = {
  async createEdge({ exam_code, student_a, student_b, similarity_score }) {
    // 🛑 HARD SAFETY: never allow nulls to crash backend
    if (!exam_code || !student_a || !student_b) {
      return null;
    }

    const query = `
      INSERT INTO similarity_edges
      (exam_code, student_a, student_b, similarity_score)
      VALUES ($1, $2, $3, $4)
      RETURNING student_a, student_b, similarity_score
    `;

    const values = [
      exam_code,
      student_a,
      student_b,
      similarity_score
    ];

    const result = await pool.query(query, values);
    return result.rows[0];
  },

  async getEdgesByExam(exam_code) {
    const query = `
      SELECT student_a, student_b, similarity_score
      FROM similarity_edges
      WHERE exam_code = $1
      ORDER BY similarity_score DESC
    `;

    const result = await pool.query(query, [exam_code]);
    return result.rows;
  },

  async deleteEdgesByExam(exam_code) {
    await pool.query(
      `DELETE FROM similarity_edges WHERE exam_code = $1`,
      [exam_code]
    );
  }
};

export default SimilarityEdgeModel;
