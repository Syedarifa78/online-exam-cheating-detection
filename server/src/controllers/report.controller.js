import { getReportsByExam } from "../services/report.service.js";

const ReportController = {
  async getReportsByExam(req, res) {
    try {
      const { examCode } = req.params;

      const reports = await getReportsByExam(examCode);

      res.status(200).json(reports);
    } catch (error) {
      console.error("Report fetch error:", error.message);
      res.status(500).json({
        error: "Failed to fetch suspicious reports"
      });
    }
  }
};

export default ReportController;
