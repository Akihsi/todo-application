import { useEffect, useState } from "react";
import API from "./services/api";

import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

function App() {

  const [todos, setTodos] = useState([]);

  const fetchTodos = async () => {

    const res = await API.get("/todos");

    setTodos(res.data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async (title) => {

    await API.post("/todos", {
      title,
      completed: false
    });

    fetchTodos();
  };

  const deleteTodo = async (id) => {

    await API.delete(`/todos/${id}`);

    fetchTodos();
  };

  const toggleComplete = async (todo) => {

    await API.put(`/todos/${todo.id}`, {
      title: todo.title,
      completed: !todo.completed
    });

    fetchTodos();
  };

  return (
    <div>

      <h1>Todo App CRUD</h1>

      <TodoForm addTodo={addTodo} />

      <TodoList
        todos={todos}
        deleteTodo={deleteTodo}
        toggleComplete={toggleComplete}
      />

    </div>
  );
}

export default App;