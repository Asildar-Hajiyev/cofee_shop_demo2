import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchShopInfo } from '../../api/coffeeApi';

export const loadShopInfo = createAsyncThunk(
  'shop/loadShopInfo',
  async (_, { rejectWithValue }) => {
    try {
      return await fetchShopInfo();
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || 'Məlumat yüklənmədi'
      );
    }
  }
);

const initialState = {
  info: null,
  loading: false,
  error: null,
};

const shopSlice = createSlice({
  name: 'shop',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadShopInfo.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadShopInfo.fulfilled, (state, action) => {
        state.loading = false;
        state.info = action.payload;
      })
      .addCase(loadShopInfo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default shopSlice.reducer;
