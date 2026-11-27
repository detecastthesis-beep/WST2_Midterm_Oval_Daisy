import { useParams, Link } from "react-router-dom";

export default function StudentDetail({ students }) {
  const { id } = useParams();
  const student = students.find((s) => s.id === id);

  if (!student) {
    return (
      <div>
        <h1>Student not found</h1>
        <Link to="/students">Back to Students</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>{student.fullName}</h1>
      <p><strong>Student ID:</strong> {student.studentId}</p>
      <p><strong>Email:</strong> {student.email}</p>
      <p><strong>Course:</strong> {student.course}</p>
      <p><strong>Year Level:</strong> {student.yearLevel}</p>
      <Link to="/students">← Back to Students</Link>
    </div>
  );
}