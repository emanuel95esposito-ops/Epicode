import { Component } from 'react';
import { Card, Modal } from 'react-bootstrap';
import CommentArea from './CommentArea.jsx';

const euro = new Intl.NumberFormat('it-IT', {
	style: 'currency',
	currency: 'EUR',
});

class SingleBook extends Component {
	state = {
		selected: false,
	};

	apri = () => this.setState({ selected: true });
	chiudi = () => this.setState({ selected: false });

	render() {
		const { book } = this.props;
		const { selected } = this.state;

		return (
			<>
				<Card
					className={selected ? 'h-100 border-danger border-3' : 'h-100'}
					onClick={this.apri}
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

				<Modal show={selected} onHide={this.chiudi} centered scrollable>
					<Modal.Header closeButton>
						<Modal.Title className='h5'>
							Recensioni · {book.title}
						</Modal.Title>
					</Modal.Header>
					<Modal.Body>
						<CommentArea asin={book.asin} />
					</Modal.Body>
				</Modal>
			</>
		);
	}
}

export default SingleBook;
