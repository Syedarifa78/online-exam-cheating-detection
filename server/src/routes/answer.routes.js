import express from "express";
import AnswerController from "../controllers/answer.controller.js";

const router = express.Router();

// Submit answer
router.post("/", AnswerController.submitAnswer);

// Get answers by exam code
router.get("/:exam_code", AnswerController.getAnswersByExam);

export default router;
