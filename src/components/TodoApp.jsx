import { useState, useEffect } from "react";

export default function TodoApp() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [darkMode, setDarkMode] = useState(true);

  // Load tasks from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks"));
    if (saved) setTasks(saved);
  }, []);

  // Save tasks
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!input.trim()) return;

    if (editIndex !== null) {
      const updated = [...tasks];
      updated[editIndex] = input;
      setTasks(updated);
      setEditIndex(null);
    } else {
      setTasks([...tasks, input]);
    }

    setInput("");
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const editTask = (index) => {
    setInput(tasks[index]);
    setEditIndex(index);
  };

  return (
    <div
      className={`w-full max-w-md p-6 rounded-xl shadow-lg ${
        darkMode ? "bg-zinc-800 text-white" : "bg-white text-black"
      }`}
    >
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">Todo App</h1>

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="text-sm px-3 py-1 bg-amber-400 text-black rounded"
        >
          {darkMode ? "Light" : "Dark"}
        </button>
      </div>

      <div className="flex gap-2 mb-4">
        <input
          className="flex-1 p-2 rounded border text-black"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter task..."
        />

        <button
          onClick={addTask}
          className="bg-amber-500 px-4 py-2 rounded text-white"
        >
          {editIndex !== null ? "Update" : "Add"}
        </button>
      </div>

      <ul className="space-y-2">
        {tasks.map((task, index) => (
          <li
            key={index}
            className="flex justify-between items-center bg-zinc-700 p-2 rounded"
          >
            <span>{task}</span>

            <div className="flex gap-2">
              <button
                onClick={() => editTask(index)}
                className="text-blue-400"
              >
                Edit
              </button>

              <button
                onClick={() => deleteTask(index)}
                className="text-red-400"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}