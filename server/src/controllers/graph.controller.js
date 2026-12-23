// src/controllers/graph.controller.js

import { getGraphByExam as getGraphByExamService } from "../services/graph.service.js";

/**
 * GET similarity graph for an exam
 * Route: GET /api/graph/:examCode
 */
export async function getSimilarityGraph(req, res) {
  try {
    const { examCode } = req.params;

    // 1️⃣ Hard validation
    if (!examCode || typeof examCode !== "string") {
      return res.status(400).json([]);
    }

    // 2️⃣ Fetch from service
    const edges = await getGraphByExamService(examCode);

    // 3️⃣ Absolute frontend safety
    if (!Array.isArray(edges)) {
      console.warn("Graph service returned non-array:", edges);
      return res.status(200).json([]);
    }

    // 4️⃣ Normalize fields (VERY IMPORTANT)
    const normalizedEdges = edges.map(e => ({
      student_a: String(e.student_a),
      student_b: String(e.student_b),
      similarity_score: Number(e.similarity_score)
    }));

    return res.status(200).json(normalizedEdges);
  } catch (error) {
    console.error("❌ Graph fetch error:", error);

    // NEVER crash frontend
    return res.status(200).json([]);
  }
}
