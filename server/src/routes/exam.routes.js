import express from "express";
import ExamController from "../controllers/exam.controller.js";

const router = express.Router();

// Create exam
router.post("/", ExamController.createExam);

// Get all exams
router.get("/", ExamController.getAllExams);

export default router;
