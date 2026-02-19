import React from "react";
import { useSelector } from "react-redux";
import TodoItem from "./TodoItem";
import EmptyState from "./EmptyState";

function TodoList({ onEdit }) {
  const todos = useSelector((state) => state.todos.items);
  const searchTerm = useSelector((state) => state.filter.searchTerm);
  const filterType = useSelector((state) => state.filter.filterType);

  const filteredTodos = todos.filter((todo) => {
    const matchesSearch = todo.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesFilter =
      filterType === "ALL" ||
      (filterType === "ACTIVE" && !todo.completed) ||
      (filterType === "COMPLETED" && todo.completed);
    return matchesSearch && matchesFilter;
  });

  if (todos.length === 0) {
    return <EmptyState />;
  }

  if (filteredTodos.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No todos match your search</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {filteredTodos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onEdit={onEdit} />
      ))}
    </div>
  );
}

export default TodoList;
