import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { api } from '../../api';

export const sendSaleRequest = createAsyncThunk(
  'sale/send',
  async (contact, { rejectWithValue }) => {
    try {
      const data = await api.sendSaleRequest(contact);
      if (data.status !== 'OK') return rejectWithValue('Сервер не принял заявку');
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

const saleSlice = createSlice({
  name: 'sale',
  initialState: { status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(sendSaleRequest.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(sendSaleRequest.fulfilled, (state) => {
        state.status = 'succeeded';
      })
      .addCase(sendSaleRequest.rejected, (state, { payload }) => {
        state.status = 'failed';
        state.error = payload ?? 'Не удалось отправить заявку';
      });
  },
});

export const selectSaleStatus = (state) => state.sale.status;

export default saleSlice.reducer;
