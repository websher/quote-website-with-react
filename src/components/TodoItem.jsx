import React from 'react';
import { useDispatch } from 'react-redux';
import { toggleComplete, deleteTodo } from '../store/slices/todoSlice';
import { Pencil, Trash2 } from 'lucide-react';

function TodoItem({ todo, onEdit }) {
  const dispatch = useDispatch();

  return (
    <div className="flex items-center gap-3 p-4 rounded-lg bg-gray-50 border border-gray-200 hover:border-gray-300 transition-all group">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => dispatch(toggleComplete(todo.id))}
        className="w-5 h-5 rounded cursor-pointer"
        style={{
          accentColor: '#6C63FF'
        }}
      />

      <span
        className={`flex-1 text-base transition-all ${
          todo.completed
            ? 'line-through text-gray-400'
            : 'text-gray-900'
        }`}
      >
        {todo.title}
      </span>

      <button
        onClick={() => onEdit(todo)}
        className="p-2 rounded-md hover:bg-gray-200 text-gray-600 transition-colors focus:outline-none focus:ring-2 opacity-0 group-hover:opacity-100 transition-opacity"
        style={{
          color: '#6C63FF',
        }}
        aria-label="Edit todo"
      >
        <Pencil className="w-4 h-4" />
      </button>

      <button
        onClick={() => dispatch(deleteTodo(todo.id))}
        className="p-2 rounded-md hover:bg-gray-200 text-gray-600 hover:text-red-600 transition-colors focus:outline-none focus:ring-2 opacity-0 group-hover:opacity-100 transition-opacity"
        style={{
          color: '#6C63FF',
        }}
        aria-label="Delete todo"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  );
}

export default TodoItem;