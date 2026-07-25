import TodoItem from "./TodoItem";

function TodoList({
  todos,
  deleteTodo,
  toggleComplete
}) {

  if (todos.length === 0) {
    return (
      <div className="content-section glass-card">

      <div className="empty-state glass-card">
        <h3>No Tasks Found</h3>
        <p> Create a task to get started. </p>
      </div>
      </div>
    );
  }

  return (
    <div className="content-section glass-card">
<h2 className="section-title">
    Your Tasks
  </h2>
    <div className="task-grid">
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          deleteTodo={deleteTodo}
          toggleComplete={toggleComplete}
        />
      ))}
    </div>
    </div>
  );
}

export default TodoList;