function DashboardCards({ summary, reports }) {
  if (!summary) return null;

  const totalStudents = summary.total_answers || 0;
  const totalEdges = summary.total_edges || 0;

  const highRiskCount = Array.isArray(reports)
    ? reports.filter(r => r.suspicion_level === "HIGH").length
    : 0;

  const avgScore =
    Array.isArray(reports) && reports.length > 0
      ? (
          reports.reduce((sum, r) => sum + r.suspicion_score, 0) /
          reports.length
        ).toFixed(2)
      : "0.00";

  const cardStyle = {
    flex: 1,
    padding: "16px",
    borderRadius: "12px",
    background: "#ffffff",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    textAlign: "center"
  };

  const valueStyle = {
    fontSize: "28px",
    fontWeight: "bold",
    marginTop: "6px"
  };

  return (
    <div
      style={{
        display: "flex",
        gap: "16px",
        marginTop: "20px",
        marginBottom: "24px"
      }}
    >
      <div style={cardStyle}>
        <div>🧑‍🎓 Students</div>
        <div style={valueStyle}>{totalStudents}</div>
      </div>

      <div style={cardStyle}>
        <div>🔗 Similarity Edges</div>
        <div style={valueStyle}>{totalEdges}</div>
      </div>

      <div style={cardStyle}>
        <div>🚩 High Risk</div>
        <div style={valueStyle}>{highRiskCount}</div>
      </div>

      <div style={cardStyle}>
        <div>📊 Avg Score</div>
        <div style={valueStyle}>{avgScore}</div>
      </div>
    </div>
  );
}

export default DashboardCards;
