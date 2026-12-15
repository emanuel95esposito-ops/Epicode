import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { API_URL } from '../api';

// Il thunk: un action creator che invece di un oggetto ritorna una funzione.
// Redux Toolkit ne ricava da solo tre azioni: pending, fulfilled, rejected.
export const searchJobs = createAsyncThunk(
	'jobs/search',
	async (query, { signal }) => {
		const response = await fetch(
			`${API_URL}?search=${encodeURIComponent(query)}&limit=20`,
			{ signal },
		);
		if (!response.ok)
			throw new Error(`Errore nella ricerca: ${response.status}`);
		const { data } = await response.json();
		return data;
	},
);

// Seconda fetta dello store, accanto a favourites.
// I tre campi sono gli stessi tre stati di una fetch: dati, caricamento, errore.
const jobsSlice = createSlice({
	name: 'jobs',
	initialState: {
		results: [],
		isLoading: false,
		fetchError: null,
	},
	reducers: {},

	// extraReducers: azioni che nascono FUORI dalla slice.
	// Qui sono le tre generate dal thunk.
	extraReducers: (builder) =>
		builder
			.addCase(searchJobs.pending, (state) => {
				state.isLoading = true;
				state.fetchError = null;
			})
			.addCase(searchJobs.fulfilled, (state, action) => {
				state.isLoading = false;
				state.results = action.payload;
			})
			.addCase(searchJobs.rejected, (state, action) => {
				state.isLoading = false;
				if (!action.meta.aborted) state.fetchError = action.error.message;
			}),
});

export default jobsSlice.reducer;
