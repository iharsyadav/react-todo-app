import Header from "./components/Header";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import { useState, useEffect } from "react";

function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks"));
    if (saved) setTasks(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text) => {
    setTasks([...tasks, { id: Date.now(), text }]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="min-h-screen flex items-center justify-center
    bg-gradient-to-br from-zinc-900 via-black to-zinc-800">

      <div className="
      w-full max-w-md p-6 rounded-2xl
      bg-white/10 backdrop-blur-lg
      border border-white/20
      shadow-2xl">

        <Header />

        <TodoInput addTask={addTask} />

        <TodoList tasks={tasks} deleteTask={deleteTask} />

      </div>
    </div>
  );
}

export default App;