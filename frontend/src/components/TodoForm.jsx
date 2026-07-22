import { useState } from "react";

function TodoForm({ addTodo }) {

  const [title, setTitle] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    addTodo(title);

    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={(e)=>setTitle(e.target.value)}
        placeholder="Enter Todo"
      />

      <button>Add</button>
    </form>
  );
}

export default TodoForm;