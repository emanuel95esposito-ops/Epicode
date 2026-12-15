import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { FETCH_URL } from './api';
import { usersApi } from './usersApi';

// Riceve un array di id ed esegue una delete per ognuno
export const deleteUsers = createAsyncThunk(
	'users/deleteUsers',
	async (ids) => {
		const deletedIds = [];

		for (const id of ids) {
			const response = await fetch(`${FETCH_URL}/${id}`, {
				method: 'DELETE',
			});
			if (response.ok) deletedIds.push(id);
		}
		return { deletedIds, failedCount: ids.length - deletedIds.length };
	},
);

const usersSlice = createSlice({
    name: 'users',
    initialState: {
        added: [],
        updated: [],
        deleted: [],
        isDeleting: false,
        deleteError: null
    },
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(deleteUsers.pending, (state) => {
            state.isDeleting = true;
            state.deleteError = null
        }).addCase(deleteUsers.fulfilled, (state, action) => {
            const {deletedIds, failedCount} = action.payload;
            state.isDeleting = false;
            state.deleted.push(...deletedIds);
            if (failedCount > 0) {
                state.deleteError = `Utenti non eliminati: ${failedCount}`;
            }
        }).addCase(deleteUsers.rejected, (state) => {
            state.isDeleting = false;
            state.deleteError = 'Errore del server';
        }).addMatcher( // ascolta le operazioni di RTK
            usersApi.endpoints.addUser.matchFulfilled, (state, action) => {
                state.added.push(action.payload);
            }
        ).addMatcher(
            usersApi.endpoints.updateUser.matchFulfilled, (state, action) => {
                const {id, changes} = action.payload;
                state.updated[id] = changes;
            }
        )
    }
})

export default usersSlice.reducer;
