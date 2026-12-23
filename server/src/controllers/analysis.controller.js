import { analyzeExam } from "../services/analysis.service.js";

const AnalysisController = {
  async analyze(req, res) {
    const { exam_code } = req.params;
    const result = await analyzeExam(exam_code);
    res.status(200).json(result);
  }
};

export default AnalysisController;
