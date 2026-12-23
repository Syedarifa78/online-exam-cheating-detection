import express from "express";
import AnalysisController from "../controllers/analysis.controller.js";
import pool from "../config/db.js";

const router = express.Router();

/**
 * Run full exam cheating analysis
 * GET /api/analysis/:exam_code
 * 🔓 Auth disabled for demo / hackathon
 */
router.get("/:exam_code", async (req, res, next) => {
  try {
    await AnalysisController.analyze(req, res);
  } catch (err) {
    console.error("ANALYSIS ERROR:", err.message);
    next(err);
  }
});

/**
 * Fetch suspicious student reports
 * GET /api/analysis/reports/:examCode
 * 🔓 Auth disabled for demo / hackathon
 */
router.get("/reports/:examCode", async (req, res) => {
  const { examCode } = req.params;

  try {
    const result = await pool.query(
      `
      SELECT student_id, suspicion_score, reason
      FROM suspicious_reports
      WHERE exam_code = $1
      ORDER BY suspicion_score DESC
      `,
      [examCode]
    );

    res.status(200).json(result.rows);
  } catch (err) {
    console.error("REPORT FETCH ERROR:", err.message);
    res.status(500).json({ error: "Failed to fetch reports" });
  }
});

export default router;
