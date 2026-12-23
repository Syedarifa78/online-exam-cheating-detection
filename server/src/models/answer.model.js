import pool from "../config/db.js";

const AnswerModel = {
  async submitAnswer({ student_id, exam_code, answer_text }) {
    const query = `
      INSERT INTO answers (student_id, exam_code, answer_text)
      VALUES ($1, $2, $3)
      RETURNING *
    `;
    const values = [student_id, exam_code, answer_text];
    const result = await pool.query(query, values);
    return result.rows[0];
  },

  async getAnswersByExam(exam_code) {
    const query = `
      SELECT * FROM answers
      WHERE exam_code = $1
      ORDER BY submitted_at ASC
    `;
    const result = await pool.query(query, [exam_code]);
    return result.rows;
  },

  async getAnswersByStudent(student_id) {
    const query = `
      SELECT * FROM answers
      WHERE student_id = $1
      ORDER BY submitted_at ASC
    `;
    const result = await pool.query(query, [student_id]);
    return result.rows;
  }
};

export default AnswerModel;
