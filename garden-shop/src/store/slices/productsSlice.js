import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { api } from '../../api';
import { localizeProduct, localizeProducts } from '../../utils/localization';

export const fetchProducts = createAsyncThunk(
  'products/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const data = await api.getProducts();
      return localizeProducts(data);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
  {
    condition: (_, { getState }) => {
      const { status } = getState().products;
      return status !== 'loading' && status !== 'succeeded';
    },
  },
);

export const fetchProductById = createAsyncThunk(
  'products/fetchById',
  async (id, { rejectWithValue }) => {
    try {
      const data = await api.getProduct(id);
      if (data.status === 'ERR') {
        return rejectWithValue({ notFound: true, message: data.message });
      }
      return localizeProduct(data[0]);
    } catch (error) {
      return rejectWithValue({ notFound: false, message: error.message });
    }
  },
);

const initialState = {
  list: [],
  status: 'idle',
  error: null,
  current: { id: null, item: null, status: 'idle', notFound: false, error: null },
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, { payload }) => {
        state.status = 'succeeded';
        state.list = payload;
      })
      .addCase(fetchProducts.rejected, (state, { payload }) => {
        state.status = 'failed';
        state.error = payload ?? 'Не удалось загрузить товары';
      })
      .addCase(fetchProductById.pending, (state, { meta }) => {
        state.current = {
          id: String(meta.arg),
          item: null,
          status: 'loading',
          notFound: false,
          error: null,
        };
      })
      .addCase(fetchProductById.fulfilled, (state, { payload, meta }) => {
        state.current = {
          id: String(meta.arg),
          item: payload,
          status: 'succeeded',
          notFound: false,
          error: null,
        };
      })
      .addCase(fetchProductById.rejected, (state, { payload, meta }) => {
        state.current = {
          id: String(meta.arg),
          item: null,
          status: 'failed',
          notFound: Boolean(payload?.notFound),
          error: payload?.message ?? 'Не удалось загрузить товар',
        };
      });
  },
});

export const selectProducts = (state) => state.products.list;
export const selectProductsStatus = (state) => state.products.status;
export const selectCurrentProduct = (state) => state.products.current;

export default productsSlice.reducer;
