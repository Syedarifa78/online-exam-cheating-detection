function ExamList({ exams, onSelect }) {
  if (!exams || exams.length === 0) {
    return <p>No exams available.</p>;
  }

  return (
    <ul style={{ padding: 0, listStyle: "none" }}>
      {exams.map((exam) => (
        <li
          key={exam.exam_code}
          onClick={() => onSelect(exam.exam_code)}
          style={{
            padding: "10px",
            border: "1px solid #ccc",
            marginBottom: "8px",
            cursor: "pointer"
          }}
        >
          <strong>{exam.exam_code}</strong>
        </li>
      ))}
    </ul>
  );
}

export default ExamList;
