import ExamModel from "../models/exam.model.js";

const ExamController = {
  async createExam(req, res) {
    try {
      const { exam_code, subject } = req.body;

      if (!exam_code) {
        return res.status(400).json({
          error: "exam_code is required"
        });
      }

      const exam = await ExamModel.createExam({
        exam_code,
        subject
      });

      res.status(201).json(exam);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async getAllExams(req, res) {
    try {
      const exams = await ExamModel.getAllExams();
      res.json(exams);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};

export default ExamController;
