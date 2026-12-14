import { createSlice } from '@reduxjs/toolkit';

// createSlice: name, initialState e reducers generano INSIEME il reducer e gli action creator
const cartSlice = createSlice({
	name: 'cart',
	initialState: { content: [] },
	reducers: {
		addToCart: (state, action) => {
			if (!state.content.some((book) => book.id === action.payload.id)) {
				state.content.push(action.payload);
			}
		},
		removeFromCart: (state, action) => {
			state.content = state.content.filter(
				(book) => book.id !== action.payload,
			);
		},
	},
});

export const { addToCart, removeFromCart } = cartSlice.actions;
export default cartSlice.reducer;
