import { configureStore } from '@reduxjs/toolkit';
import categoriesReducer from './slices/categoriesSlice';
import productsReducer from './slices/productsSlice';
import cartReducer, { CART_STORAGE_KEY } from './slices/cartSlice';
import saleReducer from './slices/saleSlice';

export const store = configureStore({
  reducer: {
    categories: categoriesReducer,
    products: productsReducer,
    cart: cartReducer,
    sale: saleReducer,
  },
});

// Корзина сохраняется в localStorage, чтобы пережить перезагрузку страницы
store.subscribe(() => {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(store.getState().cart.items));
  } catch {
    // localStorage может быть недоступен (например, режим инкогнито) — не критично
  }
});
