import { useAppSelector } from '../redux/hooks';
import { Card } from 'react-bootstrap';
import { Link } from 'react-router';
import type { Book } from '../type/Book';
import CartButton from './utils/CartButton';

interface SingleBookProp {
	bookToShow: Book;
}

const SingleBook = ({ bookToShow }: SingleBookProp) => {
	const inCart = useAppSelector((state) =>
		state.cart.content.some((b) => b.id === bookToShow.id),
	);

	return (
		<Card className='h-100'>
			<Card.Img
				variant='top'
				src={bookToShow.imageUrl}
				alt={bookToShow.title}
			/>
			<Card.Body className='d-flex flex-column'>
				<Card.Title className='fs-6'>{bookToShow.title}</Card.Title>
				<Card.Text>&euro; {bookToShow.price}</Card.Text>
				<div className='mt-auto d-flex gap-2'>
					<Link
						className='btn btn-outline-primary btn-sm'
						to={`/fetch/${bookToShow.id}`}
					>
						Dettagli
					</Link>
					<CartButton book={bookToShow} inCart={inCart} />
				</div>
			</Card.Body>
		</Card>
	);
};

export default SingleBook;
