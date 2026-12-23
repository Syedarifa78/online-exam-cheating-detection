import { computeTF, computeIDF, computeTFIDF } from "../utils/tfidf.js";
import { cosineSimilarity } from "../utils/cosineSimilarity.js";

export function runSimilarityWorker(answers) {
  const tokenized = answers.map(a => a.tokens);

  const idf = computeIDF(tokenized);

  const vectors = answers.map(a => {
    const tf = computeTF(a.tokens);
    return {
      student_id: a.student_id,
      vector: computeTFIDF(tf, idf)
    };
  });

  const results = [];

  for (let i = 0; i < vectors.length; i++) {
    for (let j = i + 1; j < vectors.length; j++) {
      const score = cosineSimilarity(
        vectors[i].vector,
        vectors[j].vector
      );

      results.push({
        student_id_1: vectors[i].student_id,
        student_id_2: vectors[j].student_id,
        similarity_score: score
      });
    }
  }

  return results;
}
