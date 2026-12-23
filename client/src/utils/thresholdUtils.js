// client/src/utils/thresholdUtils.js

export function getSuspicionLevel(score) {
  if (typeof score !== "number") return "NONE";
  if (score >= 2) return "HIGH";
  if (score >= 1.2) return "MEDIUM";
  if (score >= 0.7) return "LOW";
  return "NONE";
}
