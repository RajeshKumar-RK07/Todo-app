import React from 'react';

function TodoItem({ todo, handleEdit, handleDelete }) {
  return (
    <li className="todo-item">
      <div className="todo-content">
        <span className="todo-title">{todo.title}</span>
        <div className="todo-meta">
          <span className={`badge ${todo.priority.toLowerCase()}`}>
            {todo.priority}
          </span>
          <span className="badge category">
            {todo.category}
          </span>
        </div>
      </div>
      <div className="todo-actions">
        <button className="btn-edit" onClick={() => handleEdit(todo)}>
          Edit
        </button>
        <button className="btn-danger" onClick={() => handleDelete(todo.id)}>
          Delete
        </button>
      </div>
    </li>
  );
}

export default TodoItem;
