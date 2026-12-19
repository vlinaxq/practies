import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { api } from '../../api';
import { getActualPrice } from '../../utils/price';

export const CART_STORAGE_KEY = 'garden-shop-cart';

const loadCart = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

export const sendOrder = createAsyncThunk(
  'cart/sendOrder',
  async ({ contact }, { getState, rejectWithValue }) => {
    try {
      const items = getState().cart.items.map((item) => ({
        id: item.id,
        title: item.title,
        quantity: item.quantity,
        price: getActualPrice(item),
      }));
      const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      const data = await api.sendOrder({ ...contact, items, total });
      if (data.status !== 'OK') return rejectWithValue('Сервер не принял заказ');
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: loadCart(), orderStatus: 'idle', orderError: null },
  reducers: {
    addToCart(state, { payload: { product, quantity = 1 } }) {
      const existing = state.items.find((item) => item.id === product.id);
      if (existing) {
        existing.quantity += quantity;
      } else {
        const { id, title, price, discont_price, image } = product;
        state.items.push({ id, title, price, discont_price, image, quantity });
      }
    },
    changeQuantity(state, { payload: { id, quantity } }) {
      const item = state.items.find((cartItem) => cartItem.id === id);
      if (item) item.quantity = Math.max(1, quantity);
    },
    removeFromCart(state, { payload: id }) {
      state.items = state.items.filter((item) => item.id !== id);
    },
    finishOrder(state) {
      state.items = [];
      state.orderStatus = 'idle';
      state.orderError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendOrder.pending, (state) => {
        state.orderStatus = 'loading';
        state.orderError = null;
      })
      .addCase(sendOrder.fulfilled, (state) => {
        state.orderStatus = 'succeeded';
      })
      .addCase(sendOrder.rejected, (state, { payload }) => {
        state.orderStatus = 'failed';
        state.orderError = payload ?? 'Не удалось оформить заказ';
      });
  },
});

export const { addToCart, changeQuantity, removeFromCart, finishOrder } = cartSlice.actions;

export const selectCartItems = (state) => state.cart.items;
export const selectCartCount = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0);
export const selectCartTotal = (state) =>
  state.cart.items.reduce((sum, item) => sum + getActualPrice(item) * item.quantity, 0);
export const selectIsInCart = (id) => (state) => state.cart.items.some((item) => item.id === id);
export const selectOrderStatus = (state) => state.cart.orderStatus;
export const selectOrderError = (state) => state.cart.orderError;

export default cartSlice.reducer;
