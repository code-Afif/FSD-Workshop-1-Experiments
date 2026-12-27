import { useEffect, useState } from "react";
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent
} from "./services/studentService";

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    rollNo: "",
    name: "",
    age: "",
    branch: ""
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadStudents() {
    try {
      setLoading(true);
      const data = await getStudents();
      setStudents(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStudents();
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      await addStudent({
        rollNo: form.rollNo.trim(),
        name: form.name.trim(),
        age: Number(form.age),
        branch: form.branch.trim()
      });
      setForm({ rollNo: "", name: "", age: "", branch: "" });
      setMessage("Student added");
      await loadStudents();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleIncrementAge(student) {
    setMessage("");
    setError("");
    try {
      await updateStudent(student._id, { age: student.age + 1 });
      setMessage(`Updated age for ${student.name}`);
      await loadStudents();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    setMessage("");
    setError("");
    try {
      await deleteStudent(id);
      setMessage("Student deleted");
      await loadStudents();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="container">
      <h1>Student Management System</h1>

      <form className="student-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="rollNo"
          placeholder="Roll No (e.g. CSE301)"
          value={form.rollNo}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="age"
          placeholder="Age"
          min="1"
          value={form.age}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="branch"
          placeholder="Branch (e.g. CSE)"
          value={form.branch}
          onChange={handleChange}
          required
        />
        <button type="submit">Add Student</button>
      </form>

      {message && <p className="status success">Message: {message}</p>}
      {error && <p className="status error">Error: {error}</p>}

      <h2>Students</h2>
      {loading ? (
        <p>Loading students...</p>
      ) : students.length === 0 ? (
        <p>No students found.</p>
      ) : (
        <ul className="student-list">
          {students.map((student) => (
            <li key={student._id} className="student-item">
              <span>
                {student.rollNo} — {student.name} — {student.age} — {student.branch}
              </span>
              <div className="actions">
                <button type="button" onClick={() => handleIncrementAge(student)}>
                  +1 Age
                </button>
                <button
                  type="button"
                  className="delete-btn"
                  onClick={() => handleDelete(student._id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
