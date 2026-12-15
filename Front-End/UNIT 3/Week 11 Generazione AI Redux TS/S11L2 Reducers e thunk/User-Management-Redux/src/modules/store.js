import { configureStore } from '@reduxjs/toolkit';
import { usersApi } from './usersApi';
import usersReducer from './usersSlice';

export const store = configureStore({
	reducer: {
		[usersApi.reducerPath]: usersApi.reducer, // GET, POST, PATCH
		users: usersReducer, // DELETE e le modifiche allo stato locale, dovute al fatto che jsonplaceholder è una fake API
	},
	middleware: (getDefaultMiddleware) =>
		getDefaultMiddleware().concat(usersApi.middleware),
});
