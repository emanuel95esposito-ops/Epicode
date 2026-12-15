import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { API_URL } from '../api';

// createAsyncThunk genera da solo le tre azioni della fetch: books (l'array di stato), fetch e pending/fulfilled/rejected.
export const fetchBooks = createAsyncThunk(
	'books/fetch',
	async (_, { signal }) => {
		const response = await fetch(API_URL, { signal });
		if (!response.ok) throw new Error(`HTTP ${response.status}`);
		return response.json();
	},
);

const bookSlice = createSlice({
	name: 'books',
	initialState: { available: [], isLoading: false, fetchError: null },
	reducers: {},
	// extraReducers: rispondono alle azioni generate dal thunk, o comunque fuori dallo slice, e sono i possibili stati della fetch: dati, loading, error
	extraReducers: (builder) =>
		builder
			.addCase(fetchBooks.pending, (state) => {
				state.isLoading = true;
				state.fetchError = null;
			})
			.addCase(fetchBooks.fulfilled, (state, action) => {
				state.isLoading = false;
				state.available = action.payload;
			})
			.addCase(fetchBooks.rejected, (state, action) => {
				state.isLoading = false;
				if (!action.meta.aborted)
					state.fetchError = action.error.message;
			}),
});

export default bookSlice.reducer;
