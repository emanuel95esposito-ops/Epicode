import { createSlice } from '@reduxjs/toolkit';

export const MAX_CART = 5;

const cartSlice = createSlice({
	name: 'cart',
	initialState: { content: [] },
	reducers: {
		addToCart: (state, action) => {
			state.content.push(action.payload);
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

export const addToCartLimit = (book) => (dispatch, getState) => {
	const { content } = getState().cart;
	if (content.some((b) => b.id === book.id)) return;
	if (content.length >= MAX_CART) {
		alert('Carrello pieno!');
		return;
	}
	dispatch(addToCart(book));
};
