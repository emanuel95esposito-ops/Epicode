import { Row, Col, Spinner, Alert } from 'react-bootstrap';
import { useFetch } from '../redux/useFetch';
import type { Book } from '../type/Book';
import { API_URL } from '../api';
import SingleBook from './SingleBook';

const FetchComponent = () => {
	const { data: books, isLoading, fetchError } = useFetch<Book[]>(API_URL);

	return (
		<>
			<h2 className='text-center'>Libri di cucina</h2>
			{isLoading && (
				<Spinner animation='border' role='status' variant='success' />
			)}
			{fetchError && <Alert variant='danger'>{fetchError}</Alert>}
			<Row className='g-3'>
				{books?.map((book) => (
					<Col xs={12} md={6} lg={4} key={book.id}>
						<SingleBook bookToShow={book} />
					</Col>
				))}
			</Row>
		</>
	);
};

export default FetchComponent;
