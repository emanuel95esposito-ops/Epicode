import { Alert, Card, Col, Row, Spinner } from 'react-bootstrap';
import { useGetBooksQuery } from '../redux/booksApi';

const Catalog = () => {
	const { data: books = [], isLoading, fetchError } = useGetBooksQuery();

	if (isLoading)
		return <Spinner animation='border' role='status' className='mt-3' />;
	if (fetchError)
		return (
			<Alert variant='danger' className='mt-3'>
				Errore: {fetchError.status ?? fetchError.message}
			</Alert>
		);

	return (
		<Row className='g-3 mt-1 center-row'>
			{books.map((book) => (
				<Col xs={6} md={4} lg={3} key={book.id}>
					<Card className='h-100'>
						<Card.Img
							variant='top'
							src={book.imageUrl}
							alt={book.title}
						/>
						<Card.Body>
							<Card.Title className='fs-8'>
								{book.title}
							</Card.Title>
						</Card.Body>
					</Card>
				</Col>
			))}
		</Row>
	);
};

export default Catalog;
