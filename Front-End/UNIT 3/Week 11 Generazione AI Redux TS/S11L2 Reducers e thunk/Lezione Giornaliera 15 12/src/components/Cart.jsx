import { Col, Row, Button, Alert } from 'react-bootstrap';
import { FaTrash } from 'react-icons/fa';
import { useSelector, useDispatch } from 'react-redux';
import { Navigate } from 'react-router';
import { removeFromCart, MAX_CART } from '../redux/cartSlice';

const itPrice = new Intl.NumberFormat('it-IT', {
	style: 'currency',
	currency: 'EUR',
});

const Cart = () => {
	const myCart = useSelector((state) => state.cart.content);
	const availableBooks = useSelector((state) => state.books.available);
	const userName = useSelector((state) => state.user.name);
	const dispatch = useDispatch();

	if (!userName) return <Navigate to='/' replace />;

	const cartTotal = myCart.reduce((acc, book) => acc + Number(book.price), 0);

	return (
		<Row className='center-row'>
			<Col sm={12}>
				{myCart.length === 0 && (
					<Alert variant='info' className='mt-3'>
						Il carrello è vuoto
					</Alert>
				)}
				<ul className='list-unstyled'>
					{myCart.map((book) => (
						<li
							key={book.id}
							className='my-4 d-flex align-items-center'
						>
							<Button
								variant='danger'
								aria-label={`Rimuovi ${book.title}`}
								onClick={() =>
									dispatch(removeFromCart(book.id))
								}
							>
								<FaTrash />
							</Button>
							<img
								className='book-cover-small'
								src={book.imageUrl}
								alt={book.title}
							/>
							{book.title}
						</li>
					))}
				</ul>
			</Col>
			<Col sm={12} className='fw-bold mb-3'>
				TOTALE: {itPrice.format(cartTotal)} - {myCart.length}/{MAX_CART}{' '}
				libri nel carrello
			</Col>
			<Col sm={12} className='mb-3'>
				Libri disponibili in negozio: {availableBooks.length}
			</Col>
		</Row>
	);
};

export default Cart;
