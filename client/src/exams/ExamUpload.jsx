function ExamUpload() {
  return (
    <div
      style={{
        border: "1px dashed #ccc",
        padding: "20px",
        marginTop: "20px"
      }}
    >
      <h3>Upload Exam Answers</h3>
      <p>
        This feature will allow uploading student answers (CSV / text).
      </p>
      <p style={{ color: "#777" }}>
        (Backend integration can be added later)
      </p>
    </div>
  );
}

export default ExamUpload;
