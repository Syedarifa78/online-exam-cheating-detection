export function computeTF(tokens) {
  const tf = {};
  tokens.forEach(token => {
    tf[token] = (tf[token] || 0) + 1;
  });

  const total = tokens.length;
  for (const term in tf) {
    tf[term] = tf[term] / total;
  }

  return tf;
}

export function computeIDF(documents) {
  const idf = {};
  const totalDocs = documents.length;

  documents.forEach(doc => {
    const uniqueTokens = new Set(doc);
    uniqueTokens.forEach(token => {
      idf[token] = (idf[token] || 0) + 1;
    });
  });

  for (const token in idf) {
    idf[token] = Math.log(totalDocs / (idf[token] + 1));
  }

  return idf;
}

export function computeTFIDF(tf, idf) {
  const tfidf = {};
  for (const term in tf) {
    tfidf[term] = tf[term] * (idf[term] || 0);
  }
  return tfidf;
}
