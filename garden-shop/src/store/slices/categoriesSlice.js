import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { api } from '../../api';
import { localizeCategory, localizeProducts } from '../../utils/localization';

export const fetchCategories = createAsyncThunk(
  'categories/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const data = await api.getCategories();
      return data.map(localizeCategory);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
  {
    condition: (_, { getState }) => {
      const { status } = getState().categories;
      return status !== 'loading' && status !== 'succeeded';
    },
  },
);

export const fetchCategoryProducts = createAsyncThunk(
  'categories/fetchProducts',
  async (id, { rejectWithValue }) => {
    try {
      const data = await api.getCategoryProducts(id);
      if (data.status === 'ERR') {
        return rejectWithValue({ notFound: true, message: data.message });
      }
      return { category: localizeCategory(data.category), items: localizeProducts(data.data) };
    } catch (error) {
      return rejectWithValue({ notFound: false, message: error.message });
    }
  },
);

const initialState = {
  list: [],
  status: 'idle',
  error: null,
  current: { id: null, category: null, items: [], status: 'idle', notFound: false, error: null },
};

const categoriesSlice = createSlice({
  name: 'categories',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchCategories.fulfilled, (state, { payload }) => {
        state.status = 'succeeded';
        state.list = payload;
      })
      .addCase(fetchCategories.rejected, (state, { payload }) => {
        state.status = 'failed';
        state.error = payload ?? 'Не удалось загрузить категории';
      })
      .addCase(fetchCategoryProducts.pending, (state, { meta }) => {
        state.current = {
          id: String(meta.arg),
          category: null,
          items: [],
          status: 'loading',
          notFound: false,
          error: null,
        };
      })
      .addCase(fetchCategoryProducts.fulfilled, (state, { payload, meta }) => {
        state.current = {
          id: String(meta.arg),
          ...payload,
          status: 'succeeded',
          notFound: false,
          error: null,
        };
      })
      .addCase(fetchCategoryProducts.rejected, (state, { payload, meta }) => {
        state.current = {
          id: String(meta.arg),
          category: null,
          items: [],
          status: 'failed',
          notFound: Boolean(payload?.notFound),
          error: payload?.message ?? 'Не удалось загрузить товары категории',
        };
      });
  },
});

export const selectCategories = (state) => state.categories.list;
export const selectCategoriesStatus = (state) => state.categories.status;
export const selectCurrentCategory = (state) => state.categories.current;

export default categoriesSlice.reducer;
