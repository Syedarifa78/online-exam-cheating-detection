export function getEdgeColor(similarityScore) {
  if (similarityScore >= 0.7) return "red";
  if (similarityScore >= 0.4) return "orange";
  return "green";
}

export function isSuspicious(similarityScore, threshold = 0.4) {
  return similarityScore >= threshold;
}
