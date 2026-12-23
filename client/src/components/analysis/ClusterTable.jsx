import SuspicionBadge from "./SuspicionBadge";

function ClusterTable({ reports, threshold }) {
  // 1️⃣ Validate input
  if (!Array.isArray(reports) || reports.length === 0) {
    return <p>No suspicious data available.</p>;
  }

  // 2️⃣ HARD SANITIZATION
  const sanitized = reports.filter(
    (r) =>
      r &&
      typeof r.student_id === "string" &&
      typeof r.suspicion_score === "number" &&
      typeof r.suspicion_level === "string"
  );

  if (sanitized.length === 0) {
    return <p>No valid suspicious records found.</p>;
  }

  // 3️⃣ Threshold = VISIBILITY FILTER ONLY
  const filtered = sanitized.filter(
    (r) => r.suspicion_score >= Number(threshold)
  );

  if (filtered.length === 0) {
    return <p>No students exceed current threshold.</p>;
  }

  return (
    <>
      {/* 🔎 EXPLANATION FOR JUDGES */}
      <div
        style={{
          marginBottom: "12px",
          fontSize: "13px",
          color: "#555",
          background: "#f9f9f9",
          padding: "10px",
          borderLeft: "4px solid #1890ff"
        }}
      >
        Suspicion Level is based on <b>repeated similarity patterns</b>,
        not a single match. Threshold only controls visibility.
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
            <th style={th}>Student ID</th>
            <th style={th}>Suspicion Score</th>
            <th style={th}>Suspicion Level</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((r, index) => (
            <tr key={`${r.student_id}-${index}`}>
              <td style={td}>{r.student_id}</td>
              <td style={td}>{r.suspicion_score.toFixed(2)}</td>
              <td style={td}>
                {/* ✅ USE LEVEL, NOT SCORE */}
                <SuspicionBadge level={r.suspicion_level} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

const th = {
  border: "1px solid #ccc",
  padding: "10px",
  background: "#f4f4f4",
  textAlign: "left"
};

const td = {
  border: "1px solid #ccc",
  padding: "10px"
};

export default ClusterTable;
