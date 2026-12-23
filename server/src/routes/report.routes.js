import express from "express";
import requireAuth from "../middleware/auth.middleware.js";
import ReportController from "../controllers/report.controller.js";

const router = express.Router();

router.get(
  "/:examCode",
  requireAuth,
  ReportController.getReportsByExam
);

export default router;
