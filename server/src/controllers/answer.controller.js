import AnswerModel from "../models/answer.model.js";

const AnswerController = {
  async submitAnswer(req, res) {
    try {
      const { student_id, exam_code, answer_text } = req.body;

      if (!student_id || !exam_code || !answer_text) {
        return res.status(400).json({
          error: "student_id, exam_code, and answer_text are required"
        });
      }
      
      const answer = await AnswerModel.submitAnswer({
        student_id,
        exam_code,
        answer_text
      });

      res.status(201).json(answer);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async getAnswersByExam(req, res) {
    try {
      const { exam_code } = req.params;
      const answers = await AnswerModel.getAnswersByExam(exam_code);
      res.json(answers);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};

export default AnswerController;
