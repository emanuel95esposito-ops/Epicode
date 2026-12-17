import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { SavedNews } from '../types/news';

interface SavedState {
	elenco: SavedNews[];
}

const initialState: SavedState = {
	elenco: [],
};

const savedSlice = createSlice({
	name: 'saved',
	initialState,
	reducers: {
		// PayloadAction<T> dice che forma ha action.payload: senza, sarebbe any
		aggiungi: (state, action: PayloadAction<SavedNews>) => {
			const giaPresente = state.elenco.some(
				(salvato) => salvato.id === action.payload.id,
			);

			if (!giaPresente) {
				state.elenco.push(action.payload);
			}
		},
		rimuovi: (state, action: PayloadAction<number>) => {
			state.elenco = state.elenco.filter(
				(salvato) => salvato.id !== action.payload,
			);
		},
	},
});

export const { aggiungi, rimuovi } = savedSlice.actions;
export default savedSlice.reducer;