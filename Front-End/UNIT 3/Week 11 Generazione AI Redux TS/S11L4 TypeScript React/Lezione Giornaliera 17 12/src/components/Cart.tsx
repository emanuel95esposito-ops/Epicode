import { Button, ListGroup, Alert } from 'react-bootstrap';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { removeFromCart } from '../redux/cartSlice';

const Cart = () => {
	const content = useAppSelector((state) => state.cart.content);
	const dispatch = useAppDispatch();

	if (content.length === 0)
		return <Alert variant='info'>Il carrello è vuoto</Alert>;

	return (
		<ListGroup>
			{content.map((book) => (
				<ListGroup.Item
					key={book.id}
					className='d-flex justify-content-between align-items-center'
				>
					{book.title}
					<Button
						variant='outline-danger'
						size='sm'
						onClick={() => dispatch(removeFromCart(book.id))}
					>
						Rimuovi
					</Button>
				</ListGroup.Item>
			))}
		</ListGroup>
	);
};

export default Cart;
