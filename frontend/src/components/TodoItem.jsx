function TodoItem({
  todo,
  deleteTodo,
  toggleComplete
}) {

  const priorityClass =
    `priority ${todo.priority.toLowerCase()}`;

  return (

    <div className="task-card">

      <div className="task-header">

        <h3
          className={
            todo.completed
              ? "completed-task"
              : ""
          }
        >
          {todo.title}
        </h3>

      </div>

      {todo.description && (
        <p className="task-description">
          {todo.description}
        </p>
      )}

      <div className="task-meta">

        <span className={priorityClass}>
          {todo.priority}
        </span>

        <span className="category-badge">
          {todo.category}
        </span>

      </div>

      {todo.due_date && (
        <p className="due-date">
          Due: {todo.due_date}
        </p>
      )}

      <div className="task-actions">

        <button
          className="complete-btn"
          onClick={() =>
            toggleComplete(todo)
          }
        >
          {todo.completed
            ? "Undo"
            : "Complete"}
        </button>

        <button
          className="delete-btn"
          onClick={() =>
            deleteTodo(todo.id)
          }
        >
          Delete
        </button>

      </div>

    </div>

  );
}

export default TodoItem;