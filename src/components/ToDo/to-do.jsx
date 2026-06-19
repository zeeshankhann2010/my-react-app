import { useState, useRef } from "react";
import "./to-do.css";

export default function Todo() {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState("");
  const idCounter = useRef(0);

  const addTask = () => {
    const text = inputValue.trim();
    if (!text) return;
    idCounter.current += 1;
    setTasks((prev) => [
      ...prev,
      { id: idCounter.current, text, completed: false },
    ]);

    setInputValue("");
  };

  const toggleTask = (id) => {
    console.log("in to the toggle task function", tasks)

    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );

    console.log("tasks after", tasks);
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setEditValue("");
    }
  };

  const startEdit = (task) => {
    setEditingId(task.id);
    setEditValue(task.text);
  };

  const saveEdit = (id) => {
    const text = editValue.trim();
    if (!text) {
      deleteTask(id);
      return;
    }
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, text } : task))
    );
    setEditingId(null);
    setEditValue("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditValue("");
  };

  const handleInputKeyDown = (e) => {
    if (e.key === "Enter") addTask();
  };

  const handleEditKeyDown = (e, id) => {
    if (e.key === "Enter") saveEdit(id);
    if (e.key === "Escape") cancelEdit();
  };

  return (
    <div className="container">
      <div className="card">
        <header>
          <h1>To-Do App</h1>
          <p>Organize your day, one task at a time.</p>
        </header>

        <div className="input-row">
          <input
            type="text"
            id="taskInput"
            placeholder="What needs to be done?"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleInputKeyDown}
          />
          <button className="add-btn" id="addBtn" onClick={addTask}>
            Add Task
          </button>
        </div>

        <ul className="task-list" id="taskList">
          {tasks.length === 0 && (
            <li className="empty-state">
              No tasks yet. Add one above to get started.
            </li>
          )}

          {tasks.map((task) => (
            <li
              key={task.id}
              className={`task-item${task.completed ? " completed" : ""}`}
            >
              <label className="checkbox-wrap">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                />
                <span className="checkmark">
                  <svg viewBox="0 0 16 16" fill="none">
                    <path
                      d="M3 8.5L6.5 12L13 4.5"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </label>

              {editingId === task.id ? (
                <input
                  type="text"
                  className="edit-input"
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  onKeyDown={(e) => handleEditKeyDown(e, task.id)}
                  onBlur={() => saveEdit(task.id)}
                  autoFocus
                />
              ) : (
                <span
                  className="task-text"
                  onDoubleClick={() => startEdit(task)}
                >
                  {task.text}
                </span>
              )}

              <div className="task-actions">
                {editingId === task.id ? (
                  <button
                    className="icon-btn save-btn"
                    onClick={() => saveEdit(task.id)}
                    aria-label="Save task"
                  >
                    <svg viewBox="0 0 16 16" fill="none">
                      <path
                        d="M3 8.5L6.5 12L13 4.5"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                ) : (
                  <button
                    className="icon-btn edit-btn"
                    onClick={() => startEdit(task)}
                    aria-label="Edit task"
                  >
                    <svg viewBox="0 0 16 16" fill="none">
                      <path
                        d="M11.3 2.3a1 1 0 0 1 1.4 0l1 1a1 1 0 0 1 0 1.4L5.4 13 2 14l1-3.4 8.3-8.3Z"
                        stroke="currentColor"
                        strokeWidth="1.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                )}

                <button
                  className="icon-btn delete-btn"
                  onClick={() => deleteTask(task.id)}
                  aria-label="Delete task"
                >
                  <svg viewBox="0 0 16 16" fill="none">
                    <path
                      d="M3 4.5h10M6.5 4.5V3a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v1.5M4.5 4.5l.6 8a1 1 0 0 0 1 .9h3.8a1 1 0 0 0 1-.9l.6-8"
                      stroke="currentColor"
                      strokeWidth="1.3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}