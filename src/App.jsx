import React, { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import FilterDropdown from "./components/FilterDropdown";
import TodoList from "./components/TodoList";
import AddEditModal from "./components/AddEditModal";
import FloatingAddButton from "./components/FloatingAddButton";

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);

  const handleOpenAddModal = () => {
    setEditingTodo(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (todo) => {
    setEditingTodo(todo);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTodo(null);
  };

  return (
    <div className="min-h-screen bg-white transition-colors duration-300">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <Header />

        <div className="flex gap-3 mb-6">
          <SearchBar />
          <FilterDropdown />
        </div>

        <TodoList onEdit={handleOpenEditModal} />
      </div>

      <FloatingAddButton onClick={handleOpenAddModal} />

      <AddEditModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        editingTodo={editingTodo}
      />
    </div>
  );
}

export default App;
