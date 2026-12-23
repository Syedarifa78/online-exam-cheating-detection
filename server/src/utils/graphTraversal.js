/**
 * Calculate suspicion score per student
 * Strategy:
 *  - Count number of suspicious connections (degree)
 *  - Weight by similarity score
 *  - DO NOT normalize by count (this hides mass copying)
 */

export function calculateSuspicionScores(edges) {
  const scoreMap = {};

  edges.forEach(edge => {
    const a = edge.student_a;
    const b = edge.student_b;
    const score = edge.similarity_score;

    if (!a || !b || typeof score !== "number") return;

    // Student A
    scoreMap[a] = (scoreMap[a] || 0) + score;

    // Student B
    scoreMap[b] = (scoreMap[b] || 0) + score;
  });

  return scoreMap;
}
