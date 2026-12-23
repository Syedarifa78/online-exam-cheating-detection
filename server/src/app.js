import express from "express";
import cors from "cors";

// Route imports
import studentRoutes from "./routes/student.routes.js";
import examRoutes from "./routes/exam.routes.js";
import answerRoutes from "./routes/answer.routes.js";
import authRoutes from "./routes/auth.routes.js";
import analysisRoutes from "./routes/analysis.routes.js";
import reportRoutes from "./routes/report.routes.js";
import graphRoutes from "./routes/graph.routes.js"; // ✅ ADDED

const app = express();

/**
 * Global Middleware
 */
app.use(cors());
app.use(express.json({ limit: "10mb" }));

/**
 * Health Check
 */
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    message: "Backend is running successfully"
  });
});

/**
 * API Routes
 */
app.use("/api/auth", authRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/exams", examRoutes);
app.use("/api/answers", answerRoutes);
app.use("/api/analysis", analysisRoutes);
app.use("/api/reports", reportRoutes); // ✅
app.use("/api/graph", graphRoutes);     // ✅ ADDED (CRITICAL)

/**
 * 404 Handler
 */
app.use((req, res) => {
  res.status(404).json({
    error: "Route not found"
  });
});

/**
 * Global Error Handler
 */
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({
    error: "Internal Server Error"
  });
});

export default app;
