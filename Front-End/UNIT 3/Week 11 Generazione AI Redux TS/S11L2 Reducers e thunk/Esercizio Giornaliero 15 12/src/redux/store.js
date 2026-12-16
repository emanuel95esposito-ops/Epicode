import { configureStore } from '@reduxjs/toolkit';
import favouritesReducer from './favouritesSlice';
import jobsReducer from './jobsSlice';
import { jobsApi } from './jobsApi';

// Le chiavi sono le fette di stato: si leggono con state.favourites e state.jobs
export const store = configureStore({
	reducer: {
		favourites: favouritesReducer,
		jobs: jobsReducer,
		[jobsApi.reducerPath]: jobsApi.reducer, // la cache di RTK Query
	},
	// il middleware di RTK Query fa partire le richieste e tiene aggiornata la cache
	middleware: (getDefaultMiddleware) =>
		getDefaultMiddleware().concat(jobsApi.middleware),
});