import pool from "../config/db.js";

/**
 * Compute similarity between two answer strings
 * Returns a value between 0 and 1
 */
export function computeSimilarity(answerA, answerB) {
  if (!answerA || !answerB) return 0;

  const a = answerA.split(" ");
  const b = answerB.split(" ");

  const minLength = Math.min(a.length, b.length);
  let matches = 0;

  for (let i = 0; i < minLength; i++) {
    if (a[i] === b[i]) {
      matches++;
    }
  }

  return matches / Math.max(a.length, b.length);
}

/**
 * Save similarity edges (used by analysis pipeline)
 */
export async function saveSimilarityEdges(edges) {
  const query = `
    INSERT INTO similarity_edges
    (exam_code, student_a, student_b, similarity_score)
    VALUES ($1, $2, $3, $4)
  `;

  for (const edge of edges) {
    await pool.query(query, [
      edge.exam_code,
      edge.student_a,
      edge.student_b,
      edge.similarity_score
    ]);
  }
}

/**
 * Fetch similarity graph for an exam (USED BY FRONTEND)
 */
export async function getGraphByExam(examCode) {
  const result = await pool.query(
    `
    SELECT student_a, student_b, similarity_score
    FROM similarity_edges
    WHERE exam_code = $1
    `,
    [examCode]
  );

  return result.rows;
}
