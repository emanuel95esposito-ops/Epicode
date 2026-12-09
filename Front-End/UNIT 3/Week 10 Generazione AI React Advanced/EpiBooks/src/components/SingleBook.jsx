import { Component } from 'react';
import { Card } from 'react-bootstrap';

const euro = new Intl.NumberFormat('it-IT', {
	style: 'currency',
	currency: 'EUR',
});

class SingleBook extends Component {
	render() {
		const { book, selected, onBookSelect } = this.props;

		return (
			<Card
				className={selected ? 'h-100 border-danger border-3' : 'h-100'}
				onClick={() => onBookSelect(book.asin)}
			>
				<Card.Img
					variant='top'
					src={book.img}
					alt={book.title}
					className='book-cover'
				/>
				<Card.Body>
					<Card.Title className='h6'>{book.title}</Card.Title>
					<Card.Text>{euro.format(book.price)}</Card.Text>
				</Card.Body>
			</Card>
		);
	}
}

export default SingleBook;