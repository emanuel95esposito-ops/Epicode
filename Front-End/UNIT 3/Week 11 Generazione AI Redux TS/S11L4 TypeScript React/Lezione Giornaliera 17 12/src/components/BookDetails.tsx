import { Alert, Spinner } from 'react-bootstrap';
import { Link, useParams } from 'react-router';
import { useFetch } from '../redux/useFetch';
import type { Book } from '../type/Book';
import { API_URL } from '../api';
import { useAppSelector } from '../redux/hooks';
import CartButton from './utils/CartButton';

const BookDetails = () => {
	const { bookId } = useParams<{ bookId: string }>();
	const { data: books, isLoading, fetchError } = useFetch<Book[]>(API_URL);
	const inCart = useAppSelector((state) =>
		state.cart.content.some((b) => b.id === Number(bookId)),
	);

	if (isLoading) return <Spinner animation='border' role='status' />;
	if (fetchError) return <Alert variant='danger'>{fetchError}</Alert>;

	const book = books?.find((b) => b.id === Number(bookId));
	if (!book) return <Alert variant='danger'>Libro non trovato</Alert>;

	return (
		<article className='mx-auto' style={{ maxWidth: 640 }}>
			<h2>{book.title}</h2>
			<img
				src={book.imageUrl}
				alt={book.title}
				className='img-fluid mb-3'
			/>
			<p>{book.description}</p>
			<p className='fw-bold'>
				&euro; {book.price}&nbsp;&nbsp;
				<CartButton book={book} inCart={inCart} />
			</p>
			<Link to='/fetch'>Torna alla lista</Link>
		</article>
	);
};

export default BookDetails;
