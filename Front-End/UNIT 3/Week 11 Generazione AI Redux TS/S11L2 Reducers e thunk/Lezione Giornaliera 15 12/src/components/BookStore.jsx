import { useState } from 'react';
import { Row, Col, Spinner, Alert } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import BookList from './BookList';
import BookDetails from './BookDetails';

const BookStore = () => {
	const [bookSelected, setBookSelected] = useState(null);

	const {
		available: books,
		isLoading,
		fetchError,
	} = useSelector((state) => state.books);

	if (isLoading)
		return <Spinner animation='border' role='status' className='mt-3' />;
	if (fetchError)
		return (
			<Alert variant='danger' className='mt-3'>
				Errore nel caricamento
			</Alert>
		);

	return (
		<Row className='center-row'>
			<Col lg={4}>
				<BookList
					bookSelected={bookSelected}
					changeBook={setBookSelected}
					books={books}
				/>
			</Col>
			<Col lg={8}>
				<BookDetails bookSelected={bookSelected} />
			</Col>
		</Row>
	);
};

export default BookStore;
