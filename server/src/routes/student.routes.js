import express from "express";
import StudentController from "../controllers/student.controller.js";

const router = express.Router();

// Create student
router.post("/", StudentController.createStudent);

// Get all students
router.get("/", StudentController.getAllStudents);

export default router;
