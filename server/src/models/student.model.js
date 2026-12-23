import pool from "../config/db.js";

const StudentModel = {
  async createStudent({ student_id, name, email }) {
    const query = `
      INSERT INTO students (student_id, name, email)
      VALUES ($1, $2, $3)
      RETURNING *
    `;
    const values = [student_id, name, email];
    const result = await pool.query(query, values);
    return result.rows[0];
  },

  async getAllStudents() {
    const query = `SELECT * FROM students ORDER BY created_at DESC`;
    const result = await pool.query(query);
    return result.rows;
  },

  async getStudentByStudentId(student_id) {
    const query = `SELECT * FROM students WHERE student_id = $1`;
    const result = await pool.query(query, [student_id]);
    return result.rows[0];
  }
};

export default StudentModel;
