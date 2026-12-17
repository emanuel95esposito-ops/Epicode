import { useAppDispatch } from '../../redux/hooks';
import { addToCart } from '../../redux/cartSlice';
import { Button } from 'react-bootstrap';
import type { Book } from '../../type/Book';

interface SingleBookProp {
	book: Book;
	inCart: boolean;
}

const CartButton = ({ book, inCart }: SingleBookProp) => {
    const dispatch = useAppDispatch();

	return (
		<Button
			size='sm'
			disabled={inCart}
			onClick={() => dispatch(addToCart(book))}
		>
			{inCart ? 'Gia nel carrello' : 'Aggiungi al carrello'}
		</Button>
	);
};

export default CartButton;
