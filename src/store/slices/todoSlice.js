import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
};

const savedTodos = localStorage.getItem('todos');
if (savedTodos) {
  try {
    initialState.items = JSON.parse(savedTodos);
  } catch (error) {
    console.error('Failed to load todos:', error);
  }
}

const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: (state, action) => {
      const newTodo = {
        id: Date.now().toString(),
        title: action.payload,
        completed: false,
        createdAt: new Date().toISOString(),
      };
      state.items.unshift(newTodo);
      localStorage.setItem('todos', JSON.stringify(state.items));
    },

    updateTodo: (state, action) => {
      const { id, title } = action.payload;
      const todo = state.items.find(item => item.id === id);
      if (todo) {
        todo.title = title;
        localStorage.setItem('todos', JSON.stringify(state.items));
      }
    },

    deleteTodo: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
      localStorage.setItem('todos', JSON.stringify(state.items));
    },

    toggleComplete: (state, action) => {
      const todo = state.items.find(item => item.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
        localStorage.setItem('todos', JSON.stringify(state.items));
      }
    },
  },
});

export const { addTodo, updateTodo, deleteTodo, toggleComplete } = todoSlice.actions;
export default todoSlice.reducer;