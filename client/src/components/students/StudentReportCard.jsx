function StudentReportCard({ student }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "15px",
        borderRadius: "6px",
        marginBottom: "10px"
      }}
    >
      <h4>Student ID: {student.student_id}</h4>
      <p><strong>Suspicion Score:</strong> {student.suspicion_score}</p>
      <p><strong>Reason:</strong> {student.reason}</p>
    </div>
  );
}

export default StudentReportCard;
