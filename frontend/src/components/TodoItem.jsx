function TodoItem({
  todo,
  deleteTodo,
  toggleComplete
}) {

  return (
    <li>

      <span
        style={{
          textDecoration:
          todo.completed
            ? "line-through"
            : "none"
        }}
      >
        {todo.title}
      </span>

      <button
        onClick={()=>
          toggleComplete(todo)
        }
      >
        Toggle
      </button>

      <button
        onClick={()=>
          deleteTodo(todo.id)
        }
      >
        Delete
      </button>

    </li>
  );
}

export default TodoItem;