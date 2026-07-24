function TaskCard({
  todo,
  deleteTodo,
  toggleComplete
}) {

  return (
    <div className="task-card">

      <h3>{todo.title}</h3>
      <p>{todo.description}</p>
      <span>{todo.priority}</span>
      <span>{todo.category}</span>

      <div>

        <button onClick={() => toggleComplete(todo)}>
          {todo.completed ? "Undo" : "Complete"}
        </button>

        <button onClick={() => deleteTodo(todo.id)}>
          Delete
        </button>

      </div>

    </div>
  );
}

export default TaskCard;