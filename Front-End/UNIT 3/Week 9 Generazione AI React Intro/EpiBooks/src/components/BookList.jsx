import { Component } from 'react';
import { Button, ButtonGroup, Card, Col, Container, Row } from 'react-bootstrap';
import books from '../data/fantasy.json';
import './BookList.css';

const euro = new Intl.NumberFormat('it-IT', {
	style: 'currency',
	currency: 'EUR',
});

class BookList extends Component {
	state = {
		order: 'title',
	};

	render() {
		const sortedBooks = books.toSorted((a, b) => {
			if (this.state.order === 'title') {
				return a.title.localeCompare(b.title);
			}
			if (this.state.order === 'priceAsc') {
				return a.price - b.price;
			}
			return b.price - a.price;
		});

		return (
			<Container as='section' className='my-4'>
				<ButtonGroup size='sm' className='mb-3'>
					<Button
						variant={
							this.state.order === 'title' ? 'dark' : 'outline-dark'
						}
						onClick={() => this.setState({ order: 'title' })}
					>
						Titolo
					</Button>
					<Button
						variant={
							this.state.order === 'priceAsc' ? 'dark' : 'outline-dark'
						}
						onClick={() => this.setState({ order: 'priceAsc' })}
					>
						Prezzo ↑
					</Button>
					<Button
						variant={
							this.state.order === 'priceDesc' ? 'dark' : 'outline-dark'
						}
						onClick={() => this.setState({ order: 'priceDesc' })}
					>
						Prezzo ↓
					</Button>
				</ButtonGroup>

				<Row className='g-3'>
					{sortedBooks.map((book) => (
						<Col xs={12} md={6} lg={3} key={book.asin}>
							<Card className='h-100'>
								<Card.Img variant='top' src={book.img} className='book-cover'/>
								<Card.Body>
									<Card.Title className='h6'>
										{book.title}
									</Card.Title>
									<Card.Text>{euro.format(book.price)}</Card.Text>
								</Card.Body>
							</Card>
						</Col>
					))}
				</Row>
			</Container>
		);
	}
}

export default BookList;