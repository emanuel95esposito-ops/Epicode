import { createSlice } from '@reduxjs/toolkit';

// createSlice genera INSIEME il reducer e gli action creator.
// Il type delle action sara' "favourites/addFavourite" e "favourites/removeFavourite",
// cioe' la forma "dominio/evento" vista nelle slide.
const favouritesSlice = createSlice({
	name: 'favourites',
	initialState: { content: [] },
	reducers: {
		// payload: l'offerta intera, perche' la pagina Preferiti deve poterla mostrare
		addFavourite: (state, action) => {
			const giaPresente = state.content.some(
				(offerta) => offerta._id === action.payload._id,
			);
			if (!giaPresente) state.content.push(action.payload);
		},
		// payload: il solo _id, la minima informazione che serve al reducer
		removeFavourite: (state, action) => {
			state.content = state.content.filter(
				(offerta) => offerta._id !== action.payload,
			);
		},
	},
});

export const { addFavourite, removeFavourite } = favouritesSlice.actions;
export default favouritesSlice.reducer;
