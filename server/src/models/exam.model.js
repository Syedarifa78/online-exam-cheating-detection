import pool from "../config/db.js";

const ExamModel = {
  async createExam({ exam_code, subject }) {
    const query = `
      INSERT INTO exams (exam_code, subject)
      VALUES ($1, $2)
      RETURNING *
    `;
    const result = await pool.query(query, [exam_code, subject]);
    return result.rows[0];
  },

  async getAllExams() {
    const query = `SELECT * FROM exams ORDER BY created_at DESC`;
    const result = await pool.query(query);
    return result.rows;
  },

  async getExamByCode(exam_code) {
    const query = `SELECT * FROM exams WHERE exam_code = $1`;
    const result = await pool.query(query, [exam_code]);
    return result.rows[0];
  }
};

export default ExamModel;
