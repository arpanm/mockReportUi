import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  brand: '',
  category: '',
  model: '',
  sku: '',
  article: '',
  dateRange: {
    start: null,
    end: null
  }
};

export const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setBrand: (state, action) => {
      state.brand = action.payload;
    },
    setCategory: (state, action) => {
      state.category = action.payload;
    },
    setModel: (state, action) => {
      state.model = action.payload;
    },
    setSku: (state, action) => {
      state.sku = action.payload;
    },
    setArticle: (state, action) => {
      state.article = action.payload;
    },
    setDateRange: (state, action) => {
      state.dateRange = action.payload;
    },
    resetFilters: (state) => {
      return initialState;
    }
  }
});

export const { setBrand, setCategory, setModel, setSku, setArticle, setDateRange, resetFilters } = filtersSlice.actions;

export default filtersSlice.reducer;