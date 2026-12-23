// src/utils/thresholdUtils.js

// ================================
// EDGE-LEVEL SIMILARITY THRESHOLD
// ================================
export const SIMILARITY_THRESHOLD = 0.7;

// ================================
// NODE-LEVEL SUSPICION THRESHOLDS
// ================================
export const SUSPICION_LOW = 0.7;
export const SUSPICION_MEDIUM = 1.2;
export const SUSPICION_HIGH = 2.0;

// 🔴 REQUIRED BY analysis.service.js
// DO NOT REMOVE
export const SUSPICION_SCORE_THRESHOLD = SUSPICION_LOW;

/**
 * Decide whether a similarity edge should be created
 */
export function isSuspicious(similarityScore) {
  if (typeof similarityScore !== "number") return false;
  return similarityScore >= SIMILARITY_THRESHOLD;
}

/**
 * Classify student suspicion level
 */
export function getSuspicionLevel(score) {
  if (score >= SUSPICION_HIGH) return "HIGH";
  if (score >= SUSPICION_MEDIUM) return "MEDIUM";
  if (score >= SUSPICION_LOW) return "LOW";
  return "NONE";
}
