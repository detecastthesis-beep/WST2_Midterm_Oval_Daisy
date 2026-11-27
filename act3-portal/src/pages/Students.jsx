import { Link } from "react-router-dom";

export default function Students({ students }) {
  return (
    <div>
      <h1>Students</h1>
      {students.length === 0 ? (
        <p>
          No students registered yet. <Link to="/register">Register one</Link>.
        </p>
      ) : (
        <ul>
          {students.map((s) => (
            <li key={s.id}>
              <Link to={`/students/${s.id}`}>{s.fullName}</Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}