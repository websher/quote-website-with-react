import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { addTodo, updateTodo } from '../store/slices/todoSlice';
import { X } from 'lucide-react';

function AddEditModal({ isOpen, onClose, editingTodo }) {
  const dispatch = useDispatch();
  const [value, setValue] = useState('');

  useEffect(() => {
    if (editingTodo) {
      setValue(editingTodo.title);
    } else {
      setValue('');
    }
  }, [editingTodo, isOpen]);

  const handleSubmit = () => {
    if (value.trim()) {
      if (editingTodo) {
        dispatch(updateTodo({ id: editingTodo.id, title: value.trim() }));
      } else {
        dispatch(addTodo(value.trim()));
      }
      setValue('');
      onClose();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSubmit();
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-white bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">
            {editingTodo ? 'EDIT NOTE' : 'NEW NOTE'}
          </h2>
          <button
            onClick={onClose}
            className="p-1 rounded-md hover:bg-gray-100 text-gray-600 hover:text-gray-900 transition-colors focus:outline-none focus:ring-2"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Enter todo..."
          className="w-full px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 mb-6 transition-all"
          autoFocus
        />

        <div className="flex gap-3 justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-gray-300 text-gray-900 hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2"
          >
            CANCEL
          </button>
          <button
            onClick={handleSubmit}
            disabled={!value.trim()}
            className="px-4 py-2 rounded-lg text-white font-medium transition-colors focus:outline-none focus:ring-2 disabled:opacity-50"
            style={{
              backgroundColor: '#6C63FF',
            }}
          >
            APPLY
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddEditModal;