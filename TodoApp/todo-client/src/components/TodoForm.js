import React from 'react';

function TodoForm({ 
  title, setTitle, 
  priority, setPriority, 
  category, setCategory, 
  handleSubmit, 
  editingId, 
  cancelEdit 
}) {
  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="todo-input"
        placeholder="Enter todo title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      
      <select 
        className="todo-select" 
        value={priority} 
        onChange={(e) => setPriority(e.target.value)}
      >
        <option value="High">High Priority</option>
        <option value="Medium">Medium Priority</option>
        <option value="Low">Low Priority</option>
      </select>
      
      <select 
        className="todo-select" 
        value={category} 
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="Work">Work</option>
        <option value="Personal">Personal</option>
      </select>

      <button type="submit" className="btn-primary">
        {editingId ? 'Update' : 'Add'}
      </button>
      {editingId && (
        <button type="button" className="btn-danger" onClick={cancelEdit}>
          Cancel
        </button>
      )}
    </form>
  );
}

export default TodoForm;
