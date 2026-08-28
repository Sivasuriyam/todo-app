import TodoItem from "./TodoItem.jsx";

export default function TodoList({ todos, busyIds, onToggle, onDelete, onSave }) {
  return (
    <div className="tl-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          busy={busyIds.has(todo.id)}
          onToggle={onToggle}
          onDelete={onDelete}
          onSave={onSave}
        />
      ))}
    </div>
  );
}
