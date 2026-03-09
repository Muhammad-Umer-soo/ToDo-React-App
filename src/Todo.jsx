import { useState } from "react";
import "./Todo.css";

export default function Todo() {
  const [input, setInput] = useState("");
  const [todo, setTodo] = useState([]);
  const [index, setIndex] = useState(""); // "" = not editing

  function AddTodo() {
    if (!input.trim()) return; // guard: no empty tasks
    const cloneTodo = [...todo];
    cloneTodo.push(input.trim());
    setTodo(cloneTodo);
    setInput("");
  }

  function updateTodo() {
    if (!input.trim()) return; // guard: no empty update
    const cloneTodo = [...todo];
    cloneTodo[index] = input.trim();
    setTodo(cloneTodo);
    setInput("");
    setIndex(""); // reset → button reverts to ADD
  }

  function deleteTodo(i) {
    const cloneTodo = [...todo];
    cloneTodo.splice(i, 1);
    setTodo(cloneTodo);
    if (index === i) {
      // cancel edit if deleted item was being edited
      setInput("");
      setIndex("");
    }
  }

  function editTodo(i) {
    const cloneTodo = [...todo];
    const value = cloneTodo[i];
    setInput(value);
    setIndex(i);
  }

  function onTyping(e) {
    setInput(e.target.value);
  }

  // Enter key triggers add or update
  function handleKeyDown(e) {
    if (e.key === "Enter") {
      index === "" ? AddTodo() : updateTodo();
    }
  }

  return (
    <div className="container">
      <h1>
        {" "}
        To<span className="accent">Do</span>
      </h1>
      <p className="subtitle">Stay focused. Get things done.</p>

      {/* Input Row */}
      <div className="todo-input">
        <input
          value={input}
          onChange={onTyping}
          onKeyDown={handleKeyDown}
          type="text"
          placeholder={index === "" ? "Add a new task…" : "Editing task…"}
        />
        {index === "" ? (
          <button className="btn-add" onClick={AddTodo}>
            ＋
          </button>
        ) : (
          <button className="btn-update" onClick={updateTodo}>
            ✓ Update
          </button>
        )}
      </div>

      {/* Task count */}
      {todo.length > 0 && (
        <p className="todo-count">
          {todo.length} task{todo.length !== 1 ? "s" : ""}
        </p>
      )}

      {/* Todo List */}
      <ul className="todo-list">
        {todo.length === 0 && (
          <div className="empty-state">
            <span className="empty-icon">📋</span>
            No tasks yet — add one above!
          </div>
        )}

        {todo.map((v, i) => (
          <li key={i} className={index === i ? "editing" : ""}>
            <span className="item-num">#{i + 1}</span>
            <span className="item-text">{v}</span>
            <button className="btn-edit" onClick={() => editTodo(i)}>
              Edit
            </button>
            <button className="btn-delete" onClick={() => deleteTodo(i)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
