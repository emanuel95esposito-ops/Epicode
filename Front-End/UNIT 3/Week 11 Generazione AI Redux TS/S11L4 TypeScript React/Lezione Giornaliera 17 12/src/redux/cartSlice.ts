import type { Book } from './../type/Book';
import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface CartState {
	content: Book[];
}

const initialState: CartState = { content: [] };

const cartSlice = createSlice({
	name: 'cart',
	initialState,
	reducers: {
		addToCart: (state, action: PayloadAction<Book>) => {
			if (!state.content.some((b) => b.id === action.payload.id))
				state.content.push(action.payload);
		},
		removeFromCart: (state, action: PayloadAction<number>) => {
			state.content = state.content.filter(
				(b) => b.id !== action.payload,
			);
		},
	},
});

export const { addToCart, removeFromCart } = cartSlice.actions;
export default cartSlice.reducer;
