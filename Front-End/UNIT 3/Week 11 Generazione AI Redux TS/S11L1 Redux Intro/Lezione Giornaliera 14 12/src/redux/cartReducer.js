// Lo stesso carrello che sarà poi gestito da cartSlice creato con Redux Toolkit: non sarà collegato allo store, serve come confronto tra scrittura a mano e scrittura tramite tool

// action type: stringhe nella forma dominio/evento
export const ADD_TO_CART = 'cart/addToCart';
export const REMOVE_FROM_CART = 'cart/removeFromCart';

// action creator: cosa faranno i due eventi indicati sopra
export const addToCartAction = (book) => ({ type: ADD_TO_CART, payload: book });
export const removeFromCartAction = (id) => ({
	type: REMOVE_FROM_CART,
	payload: id,
});

const initialState = { content: [] };

// reducer: funziona pura, che non muta lo stato, lo sostituisce restituendo sempre un oggetto nuovo
const cartReducer = (state = initialState, action) => {
	switch (action.type) {
		case ADD_TO_CART:
			if (state.content.some((book) => book.id === action.payload.id))
				return state;
			return { ...state, content: [...state.content, action.payload] };
		case REMOVE_FROM_CART:
			return {
				...state,
				content: state.content.filter(
					(book) => book.id !== action.payload,
				),
			};

		default:
			return state;
	}
};

export default cartReducer;
