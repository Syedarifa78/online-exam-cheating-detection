import { useEffect, useState } from "react";
import { fetchSimilarityGraph } from "../api/analysis.api";
import GraphLegend from "./GraphLegend";

function SimilarityGraph({ examCode }) {
  const [edges, setEdges] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!examCode) {
      setEdges([]);
      setError("");
      return;
    }

    let isMounted = true;

    const loadGraph = async () => {
      try {
        const data = await fetchSimilarityGraph(examCode);

        if (!Array.isArray(data)) {
          throw new Error("Invalid graph data format");
        }

        // 🔒 HARD SANITIZATION (NO undefined allowed)
        const sanitized = data.filter(
          e =>
            e &&
            typeof e.student_a === "string" &&
            typeof e.student_b === "string" &&
            e.student_a.trim() !== "" &&
            e.student_b.trim() !== "" &&
            typeof e.similarity_score !== "undefined"
        );

        if (isMounted) {
          setEdges(sanitized);
          setError("");
        }
      } catch (err) {
        console.error("SimilarityGraph error:", err);
        if (isMounted) {
          setEdges([]);
          setError("Failed to load similarity graph data");
        }
      }
    };

    loadGraph();

    return () => {
      isMounted = false;
    };
  }, [examCode]);

  if (!examCode) return null;

  if (error) {
    return <p style={{ color: "red" }}>{error}</p>;
  }

  if (!edges.length) {
    return <p>No similarity edges found.</p>;
  }

  return (
    <div style={{ marginTop: "30px" }}>
      <h3>Similarity Graph (Edges)</h3>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={th}>Student A</th>
            <th style={th}>Student B</th>
            <th style={th}>Similarity Score</th>
          </tr>
        </thead>
        <tbody>
          {edges.map((edge, index) => (
            <tr key={`${edge.student_a}-${edge.student_b}-${index}`}>
              <td style={td}>{edge.student_a}</td>
              <td style={td}>{edge.student_b}</td>
              <td style={td}>
                {Number(edge.similarity_score).toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <GraphLegend />
    </div>
  );
}

const th = {
  border: "1px solid #ccc",
  padding: "8px",
  background: "#f4f4f4",
  textAlign: "left"
};

const td = {
  border: "1px solid #ccc",
  padding: "8px"
};

export default SimilarityGraph;
