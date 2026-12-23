import { useEffect, useState } from "react";
import { fetchSimilarityGraph } from "../../api/analysis.api";

function SimilarityGraph({ examCode }) {
  const [edges, setEdges] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!examCode) return;

    const loadGraph = async () => {
      setLoading(true);
      setError("");

      try {
        const data = await fetchSimilarityGraph(examCode);
        setEdges(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error(err);
        setError("Failed to load similarity graph data");
      } finally {
        setLoading(false);
      }
    };

    loadGraph();
  }, [examCode]);

  if (!examCode) {
    return <p>Please enter exam code to view similarity graph.</p>;
  }
  if (loading) return <p>Loading similarity graph...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (edges.length === 0) return <p>No similarity edges found.</p>;

  // 🔥 UI helpers
  const getScoreColor = (score) => {
    if (score >= 0.9) return "#e74c3c";   // HIGH
    if (score >= 0.75) return "#f39c12";  // MEDIUM
    if (score >= 0.6) return "#2ecc71";   // LOW
    return "#7f8c8d";                     // NONE
  };

  const getScoreLabel = (score) => {
    if (score >= 0.9) return "HIGH";
    if (score >= 0.75) return "MEDIUM";
    if (score >= 0.6) return "LOW";
    return "NONE";
  };

  return (
    <div style={{ marginTop: "30px" }}>
      <h3>Similarity Graph (Pairwise Analysis)</h3>

      {/* 🔍 Explanation for judges */}
      <div
        style={{
          fontSize: "13px",
          color: "#555",
          background: "#f6f8fa",
          padding: "10px",
          borderLeft: "4px solid #1890ff",
          marginBottom: "12px"
        }}
      >
        Each row represents a strong similarity edge between two students.
        Colors indicate similarity strength.
      </div>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "10px"
        }}
      >
        <thead>
          <tr>
            <th style={th}>Student A</th>
            <th style={th}>Student B</th>
            <th style={th}>Similarity</th>
            <th style={th}>Level</th>
          </tr>
        </thead>
        <tbody>
          {edges.map((edge, index) => {
            const score = edge.similarity_score;

            return (
              <tr key={index}>
                <td style={td}>{edge.student_a}</td>
                <td style={td}>{edge.student_b}</td>
                <td
                  style={{
                    ...td,
                    fontWeight: "bold",
                    color: getScoreColor(score)
                  }}
                >
                  {typeof score === "number" ? score.toFixed(2) : "-"}
                </td>
                <td style={td}>
                  <span
                    style={{
                      padding: "4px 10px",
                      borderRadius: "12px",
                      fontSize: "12px",
                      fontWeight: "bold",
                      color: "#fff",
                      backgroundColor: getScoreColor(score)
                    }}
                  >
                    {getScoreLabel(score)}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

const th = {
  border: "1px solid #ccc",
  padding: "10px",
  backgroundColor: "#f5f5f5",
  textAlign: "left"
};

const td = {
  border: "1px solid #ccc",
  padding: "10px"
};

export default SimilarityGraph;
