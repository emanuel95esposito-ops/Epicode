import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';

// configureStore crea lo store: la chiave cart sarà la sezione (slice) dello stato
export const store = configureStore({
	reducer: {
		cart: cartReducer,
	},
});
