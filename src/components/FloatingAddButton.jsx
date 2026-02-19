import React from 'react';
import { Plus } from 'lucide-react';

function FloatingAddButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-8 right-8 w-14 h-14 rounded-full text-white shadow-lg hover:shadow-xl transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 flex items-center justify-center hover:scale-110"
      style={{
        backgroundColor: '#6C63FF',
      }}
      aria-label="Add new todo"
    >
      <Plus className="w-6 h-6" />
    </button>
  );
}

export default FloatingAddButton;