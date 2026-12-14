import { configureStore } from '@reduxjs/toolkit';
import favouritesReducer from './favouritesSlice';

// La chiave "favourites" e' la fetta di stato: si legge con state.favourites
export const store = configureStore({
	reducer: {
		favourites: favouritesReducer,
	},
});
