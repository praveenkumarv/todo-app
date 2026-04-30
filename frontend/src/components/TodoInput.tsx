type Props = {
  input: string;
  setInput: (value: string) => void;
  addTodo: () => void;
};

function TodoInput({ input, setInput, addTodo }: Props) {
  return (
    <div className="flex gap-2 mb-4">
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter a task"
        className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        onKeyDown={(e) => {
          if (e.key === "Enter") addTodo();
        }}
      />

      <button
        onClick={addTodo}
        className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
      >
        Add
      </button>
    </div>
  );
}

export default TodoInput;