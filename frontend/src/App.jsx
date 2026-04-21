import { useEffect, useState } from "react";
import { todoApi } from "./api";

const App = () => {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadTodos = async (searchTerm = "") => {
    setLoading(true);
    setError("");
    try {
      const data = await todoApi.list(searchTerm);
      setTodos(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTodos();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadTodos(search);
    }, 250);

    return () => clearTimeout(timer);
  }, [search]);

  const onCreate = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      const created = await todoApi.create(title.trim());
      setTodos((prev) => [created, ...prev]);
      setTitle("");
    } catch (err) {
      setError(err.message);
    }
  };

  const toggleComplete = async (todo) => {
    try {
      const updated = await todoApi.update(todo._id, {
        completed: !todo.completed
      });
      setTodos((prev) => prev.map((item) => (item._id === todo._id ? updated : item)));
    } catch (err) {
      setError(err.message);
    }
  };

  const onDelete = async (id) => {
    try {
      await todoApi.remove(id);
      setTodos((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="page">
      <section className="card">
        <h1>Learning Fullstack Website</h1>
        <p>Node.js + React + RESTful API + MongoDB Todo App</p>

        <form className="create-form" onSubmit={onCreate}>
          <input
            type="text"
            placeholder="Enter a task..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button type="submit">Add</button>
        </form>

        <input
          type="text"
          placeholder="Search todos..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {loading && <p>Loading...</p>}
        {error && <p className="error">{error}</p>}

        <ul className="list">
          {todos.map((todo) => (
            <li key={todo._id}>
              <label className={todo.completed ? "done" : ""}>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleComplete(todo)}
                />
                {todo.title}
              </label>
              <button className="delete" onClick={() => onDelete(todo._id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
};

export default App;
