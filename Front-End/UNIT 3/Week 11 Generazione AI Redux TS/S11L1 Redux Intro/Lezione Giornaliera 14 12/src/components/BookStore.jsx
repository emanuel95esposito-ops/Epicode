import { useState, useEffect } from 'react';
import { Col, Row, Spinner, Alert } from 'react-bootstrap';
import { API_URL } from '../api';
import BookList from './BookList';
import BookDetails from './BookDetails';

const BookStore = () => {
    // Stato locale: i libri servono solo qui e ai figli diretti. In redux vanno gli stati condivisi tra parti LONTANE dell'app
	const [bookSelected, setBookSelected] = useState(null);
	// In W11D2 la fetch passerà a redux con thunk
	const [books, setBooks] = useState([]);
	const [isLoading, setIsLoading] = useState(true);
	const [fetchError, setFetchError] = useState(null);

	useEffect(() => {
		const controller = new AbortController();
		const loadBooks = async () => {
			try {
				const response = await fetch(API_URL, {
					signal: controller.signal,
				});
				if (!response.ok) throw new Error(`HTTP ${response.status}`);
				setBooks(await response.json());
			} catch (err) {
				if (err.name !== 'AbortError') setFetchError(err.message);
			} finally {
				if (!controller.signal.aborted) setIsLoading(false);
			}
		};
		loadBooks();
		return () => controller.abort();
	}, []);

	if (isLoading)
		return <Spinner animation='border' role='status' className='mt-3' />;
	if (fetchError)
		return (
			<Alert variant='danger' className='mt-3'>
				Errore nel caricamento: {fetchError}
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
