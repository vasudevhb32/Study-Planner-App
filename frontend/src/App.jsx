import { useState, useEffect } from "react";
import { getStudies, createStudy, updateStudy, deleteStudyApi } from "./api/studyApi";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [subject, setSubject] = useState("");
  const [title, setTitle] = useState("");
  const [deadline, setDeadline] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const data = await getStudies();
      setTasks(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async () => {
    if (!subject.trim() || !title.trim() || !deadline) {
      setError("Please fill out all fields.");
      return;
    }
    try {
      await createStudy({ subject, title, deadline });
      setSubject("");
      setTitle("");
      setDeadline("");
      setError(null);
      fetchTasks();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleToggle = async (task) => {
    try {
      await updateStudy(task._id, { completed: !task.completed });
      fetchTasks();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteStudyApi(id);
      fetchTasks();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="container">
      <h1>Study Planner</h1>
      <div className="input-group">
        <input
          type="text"
          placeholder="Title (e.g., Read Chapter 1)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="Subject (e.g., Math)"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />
        <input
          type="date"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
        />
        <button onClick={handleCreate}>Add Task</button>
      </div>

      {loading && <h2>Loading Tasks...</h2>}
      {error && <h2 className="error-msg">{error}</h2>}

      <ul>
        {tasks.map(task => (
          <li key={task._id}>
            <span className={`todo-text ${task.completed ? "completed-task" : ""}`}>
              <strong>{task.subject}</strong>
              {task.title}
              <small>Due: {new Date(task.deadline).toLocaleDateString()}</small>
            </span>
            <div className="actions">
              <button className="btn-toggle" onClick={() => handleToggle(task)}>
                {task.completed ? "Undo" : "Complete"}
              </button>
              <button className="btn-delete" onClick={() => handleDelete(task._id)}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;