import React, { useState, useEffect } from "react";
import "./App.css";

const STORAGE_KEY = "simple_todo_tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState("all"); // "all" | "active" | "completed"

  // load from localStorage once
  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) setTasks(JSON.parse(raw));
  }, []);

  // save to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const addOrSave = () => {
    const v = text.trim();
    if (!v) return;
    if (editingId) {
      setTasks(tasks.map(t => (t.id === editingId ? { ...t, text: v } : t)));
      setEditingId(null);
    } else {
      setTasks([{ id: Date.now(), text: v, completed: false }, ...tasks]);
    }
    setText("");
  };

  const startEdit = (task) => {
    setEditingId(task.id);
    setText(task.text);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
    if (editingId === id) { setEditingId(null); setText(""); }
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(t => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const visible = tasks.filter(t =>
    filter === "active" ? !t.completed : filter === "completed" ? t.completed : true
  );

  return (
    <div className="wrap">
      <div className="card">
        <h1 className="title">To-Do</h1>

        <div className="input-row">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addOrSave()}
            placeholder={editingId ? "Edit task..." : "Add a new task..."}
          />
          <button onClick={addOrSave}>{editingId ? "Save" : "Add"}</button>
        </div>

        <div className="tabs">
          <button className={filter === "all" ? "active" : ""} onClick={() => setFilter("all")}>All</button>
          <button className={filter === "active" ? "active" : ""} onClick={() => setFilter("active")}>Active</button>
          <button className={filter === "completed" ? "active" : ""} onClick={() => setFilter("completed")}>Completed</button>
        </div>

        <div className="list-area">
          {visible.length === 0 ? (
            <div className="empty">No Tasks</div>
          ) : (
            <ul className="list">
              {visible.map(task => (
                <li key={task.id} className={task.completed ? "done" : ""}>
                  <label className="left">
                    <input type="checkbox" checked={task.completed} onChange={() => toggleComplete(task.id)} />
                    <span className="text" onDoubleClick={() => startEdit(task)}>{task.text}</span>
                  </label>

                  <div className="actions">
                    <button onClick={() => startEdit(task)}>Edit</button>
                    <button onClick={() => deleteTask(task.id)} className="del">Delete</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
