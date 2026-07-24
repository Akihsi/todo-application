import { useState } from "react";

function TodoForm({ addTodo }) {

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "Medium",
    category: "General",
    due_date: ""
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = (e) => {

    e.preventDefault();

    addTodo(formData);

    setFormData({
      title: "",
      description: "",
      priority: "Medium",
      category: "General",
      due_date: ""
    });

  };

  return (

    <form
      className="task-form glass-card"
      onSubmit={handleSubmit}
    >

      <h2>Create Task</h2>

      <input
        name="title"
        placeholder="Task title"
        value={formData.title}
        onChange={handleChange}
        required
      />

      <textarea
        name="description"
        placeholder="Task description"
        value={formData.description}
        onChange={handleChange}
      />

<div className="form-group">
  <label>Priority</label>

  <select
    name="priority"
    value={formData.priority}
    onChange={handleChange}
  >
    <option>Low</option>
    <option>Medium</option>
    <option>High</option>
  </select>
</div>

<div className="form-group">
  <label>Category</label>

  <select
    name="category"
    value={formData.category}
    onChange={handleChange}
  >
    <option>General</option>
    <option>Development</option>
    <option>Work</option>
    <option>Personal</option>
    <option>Learning</option>
  </select>
</div>

      <input
        type="date"
        name="due_date"
        value={formData.due_date}
        onChange={handleChange}
      />

      <button
        className="primary-btn"
        type="submit"
      >
        Add Task
      </button>

    </form>

  );
}

export default TodoForm;