import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  searchTerm: '',
  filterType: 'ALL',
};

const filterSlice = createSlice({
  name: 'filter',
  initialState,
  reducers: {
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },

    setFilterType: (state, action) => {
      state.filterType = action.payload;
    },
  },
});

export const { setSearchTerm, setFilterType } = filterSlice.actions;
export default filterSlice.reducer;