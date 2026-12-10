import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchCategories, fetchMenuItems } from '../../api/coffeeApi';

export const loadMenuData = createAsyncThunk(
  'menu/loadMenuData',
  async (_, { rejectWithValue }) => {
    try {
      const [items, categories] = await Promise.all([
        fetchMenuItems(),
        fetchCategories(),
      ]);
      return { items, categories };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || 'Menyu yüklənmədi'
      );
    }
  }
);

const initialState = {
  items: [],
  categories: [],
  selectedCategory: 'all',
  searchQuery: '',
  selectedItem: null,
  loading: false,
  error: null,
};

const menuSlice = createSlice({
  name: 'menu',
  initialState,
  reducers: {
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setSelectedItem: (state, action) => {
      state.selectedItem = action.payload;
    },
    clearFilters: (state) => {
      state.selectedCategory = 'all';
      state.searchQuery = '';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadMenuData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadMenuData.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.items;
        state.categories = action.payload.categories;
      })
      .addCase(loadMenuData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const {
  setSelectedCategory,
  setSearchQuery,
  setSelectedItem,
  clearFilters,
} = menuSlice.actions;

export default menuSlice.reducer;
