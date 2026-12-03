import { Card } from 'react-bootstrap';

const euro = new Intl.NumberFormat('it-IT', {
	style: 'currency',
	currency: 'EUR',
});

const SingleBook = ({ book, selected }) => {
	return (
		<Card className={selected ? 'h-100 border-danger border-3' : 'h-100'}>
			<Card.Img variant='top' src={book.img} className='book-cover' />
			<Card.Body>
				<Card.Title className='h6'>{book.title}</Card.Title>
				<Card.Text>{euro.format(book.price)}</Card.Text>
			</Card.Body>
		</Card>
	);
};

export default SingleBook;
