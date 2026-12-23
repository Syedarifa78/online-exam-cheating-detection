import { useState } from "react";
import { runExamAnalysis } from "../api/analysis.api";

function ExamAnalysis() {
  const [examCode, setExamCode] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAnalyze = async () => {
    if (!examCode.trim()) {
      setError("Exam code is required");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const data = await runExamAnalysis(examCode);
      setResult(data);
    } catch (err) {
      setError("Failed to run analysis. Make sure backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "40px", maxWidth: "600px", margin: "auto" }}>
      <h2>Exam Cheating Analysis</h2>

      <input
        type="text"
        placeholder="Enter Exam Code (e.g. EXAM1)"
        value={examCode}
        onChange={(e) => setExamCode(e.target.value)}
        style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
      />

      <button onClick={handleAnalyze} disabled={loading}>
        {loading ? "Analyzing..." : "Run Analysis"}
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {result && (
        <div style={{ marginTop: "20px" }}>
          <p><strong>Total Answers:</strong> {result.total_answers}</p>
          <p><strong>Total Similarity Edges:</strong> {result.total_edges}</p>
          <p><strong>Suspicious Students:</strong> {result.suspicious_students}</p>
          <p>{result.message}</p>
        </div>
      )}
    </div>
  );
}

export default ExamAnalysis;
