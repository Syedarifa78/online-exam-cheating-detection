function GraphLegend() {
  return (
    <div style={{ marginTop: "15px", fontSize: "14px" }}>
      <p><strong>Graph Legend:</strong></p>

      <p>
        <span style={{ color: "red", fontWeight: "bold" }}>Red Edge</span> – High similarity (likely cheating)
      </p>

      <p>
        <span style={{ color: "orange", fontWeight: "bold" }}>Orange Edge</span> – Medium similarity
      </p>

      <p>
        <span style={{ color: "green", fontWeight: "bold" }}>Green Edge</span> – Low similarity
      </p>
    </div>
  );
}

export default GraphLegend;
