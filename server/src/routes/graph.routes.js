// src/routes/graph.routes.js

import express from "express";
import { getSimilarityGraph } from "../controllers/graph.controller.js";

const router = express.Router();

// GET /api/graph/:examCode
router.get("/:examCode", getSimilarityGraph);

export default router;
