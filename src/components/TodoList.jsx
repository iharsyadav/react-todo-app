import TodoItem from "./TodoItem";

export default function TodoList({ tasks, deleteTask }) {
  return (
    <ul className="space-y-2">
      {tasks.map((task) => (
        <TodoItem
          key={task.id}
          task={task}
          deleteTask={deleteTask}
        />
      ))}
    </ul>
  );
}