function SuspicionLegend() {
  return (
    <div style={{
      display: "flex",
      gap: "16px",
      marginBottom: "16px",
      fontSize: "14px"
    }}>
      <span>🟥 HIGH: Strong repeated similarity</span>
      <span>🟧 MEDIUM: Partial overlap</span>
      <span>🟩 LOW: Minor coincidence</span>
      <span>⬜ NONE: Normal variation</span>
    </div>
  );
}

export default SuspicionLegend;
