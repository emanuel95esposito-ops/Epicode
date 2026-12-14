import { Card } from 'react-bootstrap';

const SingleBook = ({ book, changeBook, bookSelected }) => (
	<Card
		className={bookSelected?.id === book.id ? 'custom-border mt-3' : 'mt-3'}
		onClick={() => changeBook(book)}
		style={{ cursor: 'pointer' }}
	>
		<Card.Body className='d-flex align-items-center'>
			<img className='book-image' src={book.imageUrl} alt={book.title} />
			<Card.Text className='fw-bold mb-0'>{book.title}</Card.Text>
		</Card.Body>
	</Card>
);

export default SingleBook;
