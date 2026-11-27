import { useState } from "react";
import { Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Students from "./pages/Students";
import StudentDetail from "./pages/StudentDetail";
import NotFound from "./pages/NotFound";

export default function App() {
  // Lifted state: nasa App ang listahan ng students
  const [students, setStudents] = useState([]);

  const addStudent = (student) =>
    setStudents((prev) => [...prev, { id: crypto.randomUUID(), ...student }]);

  // Ang active link ay may dagdag na class na "active"
  const linkClass = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");

  return (
    <div>
      <nav className="navbar">
        <NavLink to="/" end className={linkClass}>Home</NavLink>
        <NavLink to="/register" className={linkClass}>Register</NavLink>
        <NavLink to="/students" className={linkClass}>Students</NavLink>
      </nav>

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register onAddStudent={addStudent} />} />
          <Route path="/students" element={<Students students={students} />} />
          <Route path="/students/:id" element={<StudentDetail students={students} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}