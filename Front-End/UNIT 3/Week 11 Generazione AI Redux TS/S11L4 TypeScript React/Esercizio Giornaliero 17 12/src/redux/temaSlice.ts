import { createSlice } from '@reduxjs/toolkit';

export type Tema = 'light' | 'dark';

interface TemaState {
	attuale: Tema;
}

// deve combaciare con il data-bs-theme scritto in index.html
const initialState: TemaState = { attuale: 'dark' };

const temaSlice = createSlice({
	name: 'tema',
	initialState,
	reducers: {
		inverti: (state) => {
			state.attuale = state.attuale === 'dark' ? 'light' : 'dark';
		},
	},
});

export const { inverti } = temaSlice.actions;
export default temaSlice.reducer;