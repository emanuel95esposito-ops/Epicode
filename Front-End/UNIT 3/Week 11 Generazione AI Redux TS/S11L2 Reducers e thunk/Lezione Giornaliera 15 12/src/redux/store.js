import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';
import booksReducer from './booksSlice';
import userReducer from './userSlice';
import { booksApi } from './booksApi';

export const store = configureStore({
	reducer: {
		cart: cartReducer,
		user: userReducer,
		books: booksReducer,
		[booksApi.reducerPath]: booksApi.reducer,
	},
	middleware: (getDefaultMiddleware) =>
		getDefaultMiddleware().concat(booksApi.middleware), // Serve per la RTK Query
});
