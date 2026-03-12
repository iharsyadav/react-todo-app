import { useState } from "react";

export default function TodoInput({ addTask }) {
  const [text, setText] = useState("");

  const handleAdd = () => {
    if (!text.trim()) return;
    addTask(text);
    setText("");
  };

  return (
    <div className="flex gap-2 mb-4">
      <input
        className="flex-1 p-2 rounded bg-zinc-700 text-white outline-none"
        placeholder="Add a task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button
        onClick={handleAdd}
        className="bg-amber-500 hover:bg-amber-600 px-4 py-2 rounded text-white"
      >
        Add
      </button>
    </div>
  );
}