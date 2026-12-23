function ExamSummary({ summary }) {
  if (!summary) return null;

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "20px",
        marginTop: "20px"
      }}
    >
      <h3>Exam Summary</h3>

      <p><strong>Exam Code:</strong> {summary.exam_code}</p>
      <p><strong>Total Answers:</strong> {summary.total_answers}</p>
      <p><strong>Total Similarity Edges:</strong> {summary.total_edges}</p>
      <p><strong>Suspicious Students:</strong> {summary.suspicious_students}</p>
    </div>
  );
}

export default ExamSummary;
