import { Component } from 'react';
import { Button, ButtonGroup, Card, Col, Row } from 'react-bootstrap';

const products = [
	{
		id: 1,
		prodName: 'Mouse',
		prodPrice: 25,
	},
	{
		id: 2,
		prodName: 'Keyboard',
		prodPrice: 90,
	},
	{
		id: 3,
		prodName: 'Monitor',
		prodPrice: 120,
	},
	{
		id: 4,
		prodName: 'Printer',
		prodPrice: 140,
	},
];

const euro = new Intl.NumberFormat('it-IT', {
	style: 'currency',
	currency: 'EUR',
});

class Catalog extends Component {
	state = {
		highPrice: false,
		order: 'asc',
	};

	render() {
		const priceOrder = products
			.filter((prod) => !this.state.highPrice || prod.prodPrice > 100)
			.toSorted((a, b) =>
				this.state.order === 'asc'
					? a.prodPrice - b.prodPrice
					: b.prodPrice - a.prodPrice,
			);

		return (
			<section className='mt-4'>
				<h2>Prodotti</h2>
				<ButtonGroup className='mb-3'>
					<Button
						variant={
							this.state.order === 'asc' ? 'dark' : 'outline-dark'
						}
						onClick={() => this.setState({ order: 'asc' })}
					>
						Prezzo Asc.
					</Button>
					<Button
						variant={
							this.state.order === 'desc'
								? 'dark'
								: 'outline-dark'
						}
						onClick={() => this.setState({ order: 'desc' })}
					>
						Prezzo Disc.
					</Button>
					<Button
						variant='outline-secondary'
						onClick={() =>
							this.setState((prevState) => ({
								highPrice: !prevState.highPrice,
							}))
						}
					>
						{this.state.highPrice
							? 'Mostra tutti'
							: 'Prodotti oltre € 100'}
					</Button>
				</ButtonGroup>

				<Row className='g-3'>
					{priceOrder.map((prod) => (
						<Col sm={12} md={6} lg={3} key={prod.id}>
							<Card className='h-100'>
								<Card.Body>
									<Card.Title>{prod.prodName}</Card.Title>
									<Card.Text>
										{euro.format(prod.prodPrice)}
									</Card.Text>
								</Card.Body>
							</Card>
						</Col>
					))}
				</Row>
			</section>
		);
	}
}

export default Catalog;
