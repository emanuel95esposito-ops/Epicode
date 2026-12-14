import { Col, Row, Button, Alert, Container } from 'react-bootstrap';
import { FaTrash } from 'react-icons/fa';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart } from '../redux/cartSlice';

const price = new Intl.NumberFormat('it-IT', {
	style: 'currency',
	currency: 'EUR',
});

const Cart = () => {
	// Legge con useSelector, scrive con useDispatch
	const myCart = useSelector((state) => state.cart.content);
	const dispatch = useDispatch();

	if (myCart.length === 0) {
		return (
			<Alert variant='info' className='mt-3'>
				Il carrello è vuoto. Torna alla lista per effettuare un acquisto
			</Alert>
		);
	}

	// Totale carrello: valore derivato calcolato dallo stato, non salvato nello store
	const cartTotal = myCart.reduce((acc, book) => acc + Number(book.price), 0);

	return (
		<Container>
			<Row className='center-row'>
				<Col sm={12}>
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
					TOTALE: {price.format(cartTotal)}
				</Col>
			</Row>
		</Container>
	);
};

export default Cart;
