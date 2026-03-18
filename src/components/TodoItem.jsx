export default function TodoItem({ task, deleteTask }) {
  return (
    <li className="flex justify-between items-center bg-zinc-700 p-3 rounded-lg">
      <span>{task.text}</span>

      <button
        onClick={() => deleteTask(task.id)}
        className="text-red-400 hover:text-red-600"
      >
        Delete y
      </button>
    </li>
  );
}