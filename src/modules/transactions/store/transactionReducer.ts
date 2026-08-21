import { createSlice } from '@reduxjs/toolkit';
import {} from './transactionMiddleware';
import type { TransactionState } from './transaction.type';

const initialState: TransactionState = {
  isLoading: false,
  total: 13500,
  categories: [
    { name: 'Food', value: 200 },
    { name: 'Snack', value: 200 },
    { name: 'Travel', value: 200 },
    { name: 'Fuel', value: 200 },
    { name: 'Shopping', value: 200 },
    { name: 'Entertainment', value: 200 },
    { name: 'Electricity', value: 200 },
    { name: 'Bills', value: 200 }
  ]
};

const transactionSlice = createSlice({
  name: 'transactionReducer',
  initialState,
  reducers: {},
  extraReducers: () => {}
});

export default transactionSlice.reducer;
