import { createSlice } from '@reduxjs/toolkit';

const userSlice = createSlice({
	name: 'user',
	initialState: { name: '' },
	reducers: {
		setUsername: (state, action) => {
			state.name = action.payload;
		},
		logout: (state) => {
			state.name = '';
		},
	},
});

export const { setUsername, logout } = userSlice.actions;
export default userSlice.reducer;
