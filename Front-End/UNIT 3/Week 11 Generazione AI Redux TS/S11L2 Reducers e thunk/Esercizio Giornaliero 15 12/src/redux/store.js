import { configureStore } from '@reduxjs/toolkit';
import favouritesReducer from './favouritesSlice';
import jobsReducer from './jobsSlice';

// Le chiavi sono le fette di stato: si leggono con state.favourites e state.jobs
export const store = configureStore({
	reducer: {
		favourites: favouritesReducer,
		jobs: jobsReducer,
	},
});
