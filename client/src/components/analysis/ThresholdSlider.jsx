function ThresholdSlider({ threshold, setThreshold }) {
  return (
    <div style={{ margin: "20px 0" }}>
      <label>
        <strong>Suspicion Threshold:</strong> {threshold}
      </label>

      <input
        type="range"
        min="0"
        max="1"
        step="0.05"
        value={threshold}
        onChange={(e) => setThreshold(Number(e.target.value))}
        style={{ width: "100%", marginTop: "10px" }}
      />
    </div>
  );
}

export default ThresholdSlider;
