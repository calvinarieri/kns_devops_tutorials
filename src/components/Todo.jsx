import React, { useState, useEffect } from "react";
import "./todo.css";

export default function Todo() {
  const [todos, setTodos] = useState(() => {
    // Load initial state from local storage
    const savedTodos = localStorage.getItem("react-todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });
  const [inputValue, setInputValue] = useState("");
  const [filter, setFilter] = useState("all"); // 'all' | 'active' | 'completed'

  // Sync state to local storage whenever todos change
  useEffect(() => {
    localStorage.setItem("react-todos", JSON.stringify(todos));
  }, [todos]);

  // Handle Form Submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const newTodo = {
      id: crypto.randomUUID(), // Modern, clean unique ID generation
      text: inputValue.trim(),
      completed: false,
    };

    setTodos((prev) => [...prev, newTodo]);
    setInputValue("");
  };

  // Toggle Todo Completion status
  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Delete an individual Todo
  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  // Clear all Completed tasks
  const clearCompleted = () => {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  };

  // Filter logic
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true; // 'all'
  });

  const pendingCount = todos.filter((todo) => !todo.completed).length;

  // Format current date
  const formattedDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="todo-app-container">
      <div className="todo-card">
        <header className="todo-header">
          <div>
            <h1>My Tasks</h1>
            <p className="todo-date">{formattedDate}</p>
          </div>
          <span className="todo-badge">{pendingCount} active</span>
        </header>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="todo-form">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="What needs to be done?"
            className="todo-input"
            autoComplete="off"
          />
          <button type="submit" className="todo-add-btn">
            Add Task
          </button>
        </form>

        {/* Filter Controls */}
        <div className="todo-filters">
          {["all", "active", "completed"].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`filter-btn ${filter === type ? "active" : ""}`}
            >
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>

        {/* Task List */}
        {filteredTodos.length > 0 ? (
          <ul className="todo-list">
            {filteredTodos.map((todo) => (
              <li
                key={todo.id}
                className={`todo-item ${todo.completed ? "completed" : ""}`}
              >
                <div
                  className="todo-item-left"
                  onClick={() => toggleTodo(todo.id)}
                >
                  <div className="todo-checkbox">
                    {todo.completed && <span className="checkmark">✓</span>}
                  </div>
                  <span className="todo-text">{todo.text}</span>
                </div>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="todo-delete-btn"
                  aria-label="Delete task"
                >
                  &times;
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="todo-empty-state">
            <p>No tasks found in this view!</p>
          </div>
        )}

        {/* Footer controls */}
        <footer className="todo-footer">
          <span>{pendingCount} item{pendingCount !== 1 ? "s" : ""} left</span>
          {todos.some((todo) => todo.completed) && (
            <button onClick={clearCompleted} className="todo-clear-btn">
              Clear Completed
            </button>
          )}
        </footer>
      </div>
    </div>
  );
}