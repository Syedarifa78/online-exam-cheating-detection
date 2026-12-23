import StudentModel from "../models/student.model.js";

const StudentController = {
  async createStudent(req, res) {
    try {
      const { student_id, name, email } = req.body;

      if (!student_id || !name) {
        return res.status(400).json({
          error: "student_id and name are required"
        });
      }

      const student = await StudentModel.createStudent({
        student_id,
        name,
        email
      });

      res.status(201).json(student);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async getAllStudents(req, res) {
    try {
      const students = await StudentModel.getAllStudents();
      res.json(students);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};

export default StudentController;
