import { Component } from 'react';
import {
	Button,
	ButtonGroup,
	Col,
	Container,
	Form,
	Row,
} from 'react-bootstrap';
import CommentArea from './CommentArea.jsx';
import books from '../data/fantasy.json';
import SingleBook from './SingleBook.jsx';
import './BookList.css';

const sortOptions = [
	{ value: 'title', label: 'Titolo' },
	{ value: 'priceAsc', label: 'Prezzo ↑' },
	{ value: 'priceDesc', label: 'Prezzo ↓' },
];

class BookList extends Component {
	state = {
		order: 'title',
		query: '',
		maxPrice: '',
		selectedAsin: null,
	};

	handleBookSelect = (asin) => this.setState({ selectedAsin: asin });

	render() {
		const { order, query, maxPrice, selectedAsin } = this.state;

		const filteredBooks = books.filter((book) => {
			const matchTitle = book.title.toLowerCase().includes(query.toLowerCase());
			const matchPrice = maxPrice === '' || book.price <= Number(maxPrice);
			return matchTitle && matchPrice;
		});

		const sortedBooks = filteredBooks.toSorted((a, b) => {
			if (order === 'title') {
				return a.title.localeCompare(b.title);
			}
			if (order === 'priceAsc') {
				return a.price - b.price;
			}
			return b.price - a.price;
		});

		return (
			<Container as='section' className='my-4'>
				<Row>
					<Col lg={8}>
						<Row className='mb-3'>
							<Col md={8}>
								<Form.Group controlId='search'>
									<Form.Label>Cerca un libro</Form.Label>
									<Form.Control
										type='search'
										placeholder='Titolo...'
										value={query}
										onChange={(e) => this.setState({ query: e.target.value })}
									/>
								</Form.Group>
							</Col>
							<Col md={4}>
								<Form.Group controlId='maxPrice'>
									<Form.Label>Prezzo massimo</Form.Label>
									<Form.Select
										value={maxPrice}
										onChange={(e) =>
											this.setState({ maxPrice: e.target.value })
										}
									>
										<option value=''>Tutti</option>
										<option value='10'>Fino a 10 €</option>
										<option value='15'>Fino a 15 €</option>
										<option value='20'>Fino a 20 €</option>
									</Form.Select>
								</Form.Group>
							</Col>
						</Row>

						<ButtonGroup size='sm' className='mb-3'>
							{sortOptions.map((option) => (
								<Button
									key={option.value}
									variant={order === option.value ? 'dark' : 'outline-dark'}
									onClick={() => this.setState({ order: option.value })}
								>
									{option.label}
								</Button>
							))}
						</ButtonGroup>

						<p className='text-secondary small'>
							{filteredBooks.length}{' '}
							{filteredBooks.length === 1 ? 'libro trovato' : 'libri trovati'}
						</p>

						<Row className='g-3'>
							{sortedBooks.map((book) => (
								<Col xs={12} md={6} lg={4} key={book.asin}>
									<SingleBook
										book={book}
										selected={book.asin === selectedAsin}
										onBookSelect={this.handleBookSelect}
									/>
								</Col>
							))}
						</Row>
					</Col>

					<Col lg={4}>
						<div className='sticky-top pt-3'>
							<CommentArea asin={selectedAsin} />
						</div>
					</Col>
				</Row>
			</Container>
		);
	}
}

export default BookList;
