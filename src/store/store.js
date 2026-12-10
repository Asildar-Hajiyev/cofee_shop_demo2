import { configureStore } from '@reduxjs/toolkit';
import menuReducer from './slices/menuSlice';
import shopReducer from './slices/shopSlice';

export const store = configureStore({
  reducer: {
    menu: menuReducer,
    shop: shopReducer,
  },
});
