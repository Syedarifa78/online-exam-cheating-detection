import { useState } from "react";
import { runExamAnalysis } from "../api/analysis.api";

function ExamDashboard() {
  const [examCode, setExamCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleRunAnalysis = async () => {
    if (!examCode.trim()) {
      setError("Please enter an exam code (e.g. EXAM1)");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const data = await runExamAnalysis(examCode);
      setResult(data);
    } catch (err) {
      setError("Analysis failed. Is backend running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "24px" }}>
      <h2>Exam Dashboard</h2>

      {/* INPUT FIELD */}
      <input
        type="text"
        placeholder="Enter Exam Code (e.g. EXAM1)"
        value={examCode}
        onChange={(e) => setExamCode(e.target.value)}
        style={{ padding: "8px", width: "260px" }}
      />

      <br /><br />

      {/* BUTTON */}
      <button onClick={handleRunAnalysis}>
        Run Cheating Analysis
      </button>

      <br /><br />

      {/* STATES */}
      {loading && <p>Running analysis...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* RESULT */}
      {result && (
        <div>
          <h4>Result</h4>
          <p>Exam Code: {result.exam_code}</p>
          <p>Total Answers: {result.total_answers}</p>
          <p>Total Similarities: {result.total_edges}</p>
          <p>Suspicious Students: {result.suspicious_students}</p>
        </div>
      )}
    </div>
  );
}

export default ExamDashboard;
