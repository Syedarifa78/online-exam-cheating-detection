import { useEffect, useState } from "react";
import { fetchStudentsByExam } from "../../services/api.js";

function StudentTable({ examCode }) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!examCode) return;

    const loadStudents = async () => {
      setLoading(true);
      try {
        const data = await fetchStudentsByExam(examCode);
        setStudents(data || []);
      } catch (err) {
        console.error("Failed to load students");
      } finally {
        setLoading(false);
      }
    };

    loadStudents();
  }, [examCode]);

  if (!examCode) {
    return <p>Enter exam code to view students.</p>;
  }

  if (loading) {
    return <p>Loading students...</p>;
  }

  return (
    <div style={{ marginTop: "30px" }}>
      <h3>Students</h3>

      <table border="1" cellPadding="10" cellSpacing="0">
        <thead>
          <tr>
            <th>Student ID</th>
            <th>Name</th>
          </tr>
        </thead>
        <tbody>
          {students.length === 0 && (
            <tr>
              <td colSpan="2">No students found</td>
            </tr>
          )}

          {students.map((student) => (
            <tr key={student.student_id}>
              <td>{student.student_id}</td>
              <td>{student.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;
