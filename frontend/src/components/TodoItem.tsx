type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

type Props = {
  todo: Todo;
  toggleTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
};

function TodoItem({ todo, toggleTodo, deleteTodo }: Props) {
  return (
    <li className="flex justify-between items-center bg-gray-50 p-3 rounded-lg mb-2 shadow-sm transition duration-200 hover:scale-[1.01]">
      <span
        onClick={() => toggleTodo(todo.id)}
        className={`cursor-pointer ${
          todo.completed
            ? "line-through text-gray-400"
            : "text-gray-800"
        }`}
      >
        {todo.text}
      </span>

      <button
        onClick={() => deleteTodo(todo.id)}
        className="text-red-500 hover:text-red-700"
      >
        ✕
      </button>
    </li>
  );
}

export default TodoItem;