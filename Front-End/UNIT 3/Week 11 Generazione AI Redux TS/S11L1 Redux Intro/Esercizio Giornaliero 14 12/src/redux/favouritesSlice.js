import { createSlice } from '@reduxjs/toolkit';

// Il preferito e' l'AZIENDA, non la singola offerta: nello store stanno i nomi.
// createSlice genera INSIEME il reducer e gli action creator; i type saranno
// "favourites/addFavourite" e "favourites/removeFavourite", la forma
// "dominio/evento" vista nelle slide.
const favouritesSlice = createSlice({
	name: 'favourites',
	initialState: { list: [] },
	reducers: {
		// payload: il solo nome dell'azienda, la minima informazione che serve
		addFavourite: (state, action) => {
			if (!state.list.includes(action.payload)) {
				state.list.push(action.payload);
			}
		},
		removeFavourite: (state, action) => {
			state.list = state.list.filter(
				(azienda) => azienda !== action.payload,
			);
		},
	},
});

export const { addFavourite, removeFavourite } = favouritesSlice.actions;
export default favouritesSlice.reducer;
