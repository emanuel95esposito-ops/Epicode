import { Col, Row, Button } from 'react-bootstrap';
import { FaShoppingCart } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import { addToCartLimit } from '../redux/cartSlice';

const BookDetails = ({ bookSelected }) => {
	const dispatch = useDispatch();
	const name = useSelector((state) => state.user.name);
	const inCart = useSelector((state) =>
		state.cart.content.some((book) => book.id === bookSelected?.id),
	);

	if (!bookSelected) {
		return <h3 className='mt-3'>Clicca su un libro per i dettagli</h3>;
	}

	return (
		<div className='mt-3'>
			<h2>{bookSelected.title}</h2>
			<Row className='mt-3'>
				<Col sm={4}>
					<img
						className='book-cover'
						src={bookSelected.imageUrl}
						alt={bookSelected.title}
					/>
				</Col>
				<Col sm={8}>
					<p>
						<span className='fw-bold'>Prezzo: </span>{' '}
						{bookSelected.price} &euro;
					</p>
					<p>
						<span className='fw-bold'>Descrizione: </span>{' '}
						{bookSelected.description} &euro;
					</p>
					{name ? (
						<Button
							className='d-flex align-items-center'
							disabled={inCart}
							onClick={() =>
								dispatch(addToCartLimit(bookSelected))
							}
						>
							<span className='me-2'>
								{inCart
									? 'Già nel carrello'
									: 'Aggiungi al carrello'}
							</span>
							<FaShoppingCart />
						</Button>
					) : (
						<p>Fai il login per acquistare</p>
					)}
				</Col>
			</Row>
		</div>
	);
};

export default BookDetails;
