import { useState, useEffect } from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";

type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

function App() {
  const API_URL = "http://localhost/api-todo/index.php/todos";

  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState("");

  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false); // 👈 separate loading
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchTodos();
  }, []);

  // 🔄 GET
  const fetchTodos = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await fetch(API_URL);
      const data = await res.json();

      setTodos(data);
    } catch {
      setError("Failed to load todos");
    } finally {
      setLoading(false);
    }
  };

  // ➕ POST
  const addTodo = async () => {
    if (!input.trim()) return;

    try {
      setActionLoading(true);

      await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text: input }),
      });

      setInput("");
      await fetchTodos();
    } catch {
      setError("Failed to add todo");
    } finally {
      setActionLoading(false);
    }
  };

  // ❌ DELETE
  const deleteTodo = async (id: number) => {
    try {
      setActionLoading(true);

      await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      await fetchTodos();
    } catch {
      setError("Failed to delete");
    } finally {
      setActionLoading(false);
    }
  };

  // 🔁 PUT
  const toggleTodo = async (id: number) => {
    try {
      setActionLoading(true);

      await fetch(`${API_URL}/${id}`, {
        method: "PUT",
      });

      await fetchTodos();
    } catch {
      setError("Failed to update");
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4 text-center">
          Todo App
        </h1>

        {error && (
          <p className="text-red-500 text-sm mb-2">{error}</p>
        )}

        <TodoInput
          input={input}
          setInput={setInput}
          addTodo={addTodo}
        />

        {loading && (
          <p className="text-gray-500 text-sm mt-2">Loading...</p>
        )}

        <TodoList
          todos={todos}
          toggleTodo={toggleTodo}
          deleteTodo={deleteTodo}
          loading={loading}
        />
      </div>
    </div>
  );
}

export default App;