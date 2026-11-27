import { useState } from "react";

export default function App() {
  const [tasks, setTasks] = useState([]); // { id, title, done }
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all"); // bonus: all | active | completed

  const addTask = () => {
    const title = text.trim();
    if (!title) return; // ignore empty input
    setTasks((prev) => [...prev, { id: crypto.randomUUID(), title, done: false }]);
    setText("");
  };

  const toggleTask = (id) =>
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );

  const deleteTask = (id) =>
    setTasks((prev) => prev.filter((t) => t.id !== id));

  const visibleTasks = tasks.filter((t) => {
    if (filter === "active") return !t.done;
    if (filter === "completed") return t.done;
    return true;
  });

  const completedCount = tasks.filter((t) => t.done).length;

  return (
    <div className="container">
      <h1>Class Requirements To-Do List</h1>

      <div className="row">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
          placeholder="Add a requirement..."
        />
        <button onClick={addTask}>Add</button>
      </div>

      <div className="row">
        {["all", "active", "completed"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={filter === f ? "filter active" : "filter"}
          >
            {f[0].toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <ul>
        {visibleTasks.map((task) => (
          <li key={task.id}>
            <span
              onClick={() => toggleTask(task.id)}
              className={task.done ? "task done" : "task"}
            >
              {task.title}
            </span>
            <button className="delete" onClick={() => deleteTask(task.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>

      <p>
        {tasks.length === 0
          ? "No tasks yet!"
          : `${completedCount} of ${tasks.length} completed`}
      </p>
    </div>
  );
}