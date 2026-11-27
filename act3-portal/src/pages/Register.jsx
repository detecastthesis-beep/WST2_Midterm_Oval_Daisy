import { useState } from "react";
import { useNavigate } from "react-router-dom";

const COURSES = ["BSIT", "BSCS", "BSIS", "BSEd"];
const YEAR_LEVELS = ["1st Year", "2nd Year", "3rd Year", "4th Year"];

const emptyForm = {
  fullName: "",
  studentId: "",
  email: "",
  course: "",
  yearLevel: "",
};

function validate(values) {
  const errors = {};

  if (!values.fullName.trim()) errors.fullName = "Full name is required.";

  if (!values.studentId.trim()) errors.studentId = "Student ID is required.";
  else if (!/^\d{4}-\d{4}$/.test(values.studentId))
    errors.studentId = "Student ID must look like 2024-0001.";

  if (!values.email.trim()) errors.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errors.email = "Enter a valid email address.";

  if (!values.course) errors.course = "Please select a course.";
  if (!values.yearLevel) errors.yearLevel = "Please select a year level.";

  return errors;
}

export default function Register({ onAddStudent }) {
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  // Controlled inputs: ang state ang "source of truth"
  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const foundErrors = validate(values);
    setErrors(foundErrors);

    if (Object.keys(foundErrors).length === 0) {
      onAddStudent(values);
      navigate("/students");
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h1>Register Student</h1>

      <label>Full Name</label>
      <input name="fullName" value={values.fullName} onChange={handleChange} />
      {errors.fullName && <p className="error">{errors.fullName}</p>}

      <label>Student ID</label>
      <input
        name="studentId"
        placeholder="2024-0001"
        value={values.studentId}
        onChange={handleChange}
      />
      {errors.studentId && <p className="error">{errors.studentId}</p>}

      <label>Email</label>
      <input name="email" value={values.email} onChange={handleChange} />
      {errors.email && <p className="error">{errors.email}</p>}

      <label>Course</label>
      <select name="course" value={values.course} onChange={handleChange}>
        <option value="">-- Select course --</option>
        {COURSES.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
      {errors.course && <p className="error">{errors.course}</p>}

      <label>Year Level</label>
      <div className="radios">
        {YEAR_LEVELS.map((y) => (
          <label key={y} className="radio">
            <input
              type="radio"
              name="yearLevel"
              value={y}
              checked={values.yearLevel === y}
              onChange={handleChange}
            />{" "}
            {y}
          </label>
        ))}
      </div>
      {errors.yearLevel && <p className="error">{errors.yearLevel}</p>}

      <button type="submit">Register</button>
    </form>
  );
}