import { useState } from "react";
import {
  runExamAnalysis,
  fetchSuspiciousReports
} from "../api/analysis.api";

import SimilarityGraph from "../components/analysis/SimilarityGraph";
import ClusterTable from "../components/analysis/ClusterTable";
import ThresholdSlider from "../components/analysis/ThresholdSlider";
import SuspicionLegend from "../components/analysis/SuspicionLegend";
import DashboardCards from "../components/analysis/DashboardCards";

// ✅ FRONTEND UTILITY
import { getSuspicionLevel } from "../utils/thresholdUtils";

function StudentAnalysis() {
  const [examCode, setExamCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState(null);
  const [reports, setReports] = useState([]);
  const [threshold, setThreshold] = useState(0.5);
  const [error, setError] = useState("");

  const handleAnalyze = async () => {
    if (!examCode.trim()) {
      setError("Please enter exam code");
      return;
    }

    setLoading(true);
    setError("");
    setSummary(null);
    setReports([]);

    try {
      // 1️⃣ Run analysis
      const result = await runExamAnalysis(examCode);
      setSummary(result);

      // 2️⃣ Fetch suspicious reports
      const suspicious = await fetchSuspiciousReports(examCode);

      // 3️⃣ Normalize + attach suspicion level (UI ONLY)
      let normalizedReports = [];

      if (Array.isArray(suspicious)) {
        normalizedReports = suspicious.map((r) => ({
          ...r,
          suspicion_level: getSuspicionLevel(r.suspicion_score)
        }));
      } else if (suspicious && typeof suspicious === "object") {
        normalizedReports = Object.entries(suspicious).map(
          ([student_id, suspicion_score]) => ({
            student_id,
            suspicion_score,
            suspicion_level: getSuspicionLevel(suspicion_score)
          })
        );
      }

      setReports(normalizedReports);
    } catch (err) {
      console.error(err);
      setError("Analysis failed. Backend error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "24px", maxWidth: "1100px", margin: "0 auto" }}>
      <h2>Online Exam Cheating Analysis</h2>

      {/* 🔹 INPUT */}
      <input
        type="text"
        placeholder="Enter Exam Code (e.g. EXAM1)"
        value={examCode}
        onChange={(e) => setExamCode(e.target.value)}
        style={{ padding: "8px", width: "260px" }}
      />

      <br /><br />

      <button onClick={handleAnalyze} disabled={loading}>
        {loading ? "Analyzing..." : "Run Analysis"}
      </button>

      <br /><br />

      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* 🔹 SUMMARY */}
      {summary && (
        <>
          <div
            style={{
              marginTop: "16px",
              padding: "12px",
              background: "#f6f8fa",
              borderLeft: "4px solid #1890ff"
            }}
          >
            <h4>Summary</h4>
            <p>Exam Code: {summary.exam_code}</p>
            <p>Total Answers: {summary.total_answers}</p>
            <p>Total Similarities: {summary.total_edges}</p>
            <p>Suspicious Students: {summary.suspicious_students}</p>
          </div>

          {/* 🔥 DASHBOARD CARDS (BIG VISUAL IMPACT) */}
          <DashboardCards
            summary={summary}
            reports={reports}
          />
        </>
      )}

      {/* 🔥 LEGEND (EXPLAINS “ALL HIGH” ISSUE) */}
      <SuspicionLegend />

      {/* 🔹 FILTER */}
      <ThresholdSlider
        threshold={threshold}
        setThreshold={setThreshold}
      />

      {/* 🔹 MAIN RESULTS */}
      <ClusterTable
        reports={reports}
        threshold={threshold}
      />

      {/* 🔹 EVIDENCE */}
      <SimilarityGraph examCode={examCode} />
    </div>
  );
}

export default StudentAnalysis;
