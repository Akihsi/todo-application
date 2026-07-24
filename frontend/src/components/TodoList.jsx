import TodoItem from "./TodoItem";

function TodoList({
  todos,
  deleteTodo,
  toggleComplete
}) {

  if (todos.length === 0) {

    return (
      <div className="empty-state glass-card">

        <h3>No Tasks Found</h3>

        <p>
          Create a task to get started.
        </p>

      </div>
    );
  }

  return (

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

  );
}

export default TodoList;