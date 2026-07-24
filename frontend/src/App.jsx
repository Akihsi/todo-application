import { useEffect, useState } from "react";
import API from "./services/api";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import Header from "./components/Header";
import DashboardStats from "./components/DashboardStats";
import SearchBar from "./components/SearchBar";
import FilterBar from "./components/FilterBar";
import "./App.css";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");
  const [todos, setTodos] = useState([]);

  const fetchTodos = async () => {
    const res = await API.get("/todos");
    setTodos(res.data);
  };

  useEffect(() => {fetchTodos();}, []);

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
const filteredTodos = todos.filter(todo => {

  const matchesSearch =
    todo.title
      .toLowerCase()
      .includes(
        searchTerm.toLowerCase()
      );

  if (filter === "active")
    return matchesSearch &&
      !todo.completed;

  if (filter === "completed")
    return matchesSearch &&
      todo.completed;

  return matchesSearch;
});
  return (
    <>
  <div className="bg-orb orb-1"></div>
  <div className="bg-orb orb-2"></div>

  <div className="app-container">
      <Header />
      <DashboardStats todos={todos}/>
      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />
      <FilterBar
        filter={filter}
        setFilter={setFilter}
      />
      <TodoForm addTodo={addTodo} />
      <TodoList
        todos={filteredTodos}
        deleteTodo={deleteTodo}
        toggleComplete={toggleComplete}
      />
</div>
</>
  );
}

export default App;