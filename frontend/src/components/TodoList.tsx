import TodoItem from "./TodoItem";

type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

type Props = {
  todos: Todo[];
  toggleTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
  loading: boolean; // 👈 add this
};

function TodoList({ todos, toggleTodo, deleteTodo, loading }: Props) {
  if (todos.length === 0 && !loading) {
    return (
      <p className="text-gray-500 text-center mt-4">
        No tasks yet 👀
      </p>
    );
  }

  return (
    <ul className="mt-4">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          toggleTodo={toggleTodo}
          deleteTodo={deleteTodo}
        />
      ))}
    </ul>
  );
}

export default TodoList;