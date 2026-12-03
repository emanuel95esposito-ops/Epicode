import { Component } from 'react';
import { Carousel, Col, Row } from 'react-bootstrap';
import menu from '../assets/data/menu.json';

class MenuShow extends Component {
	state = {
		activeItem: menu[0],
	};

	render() {
		return (
			<Row className='justify-content-center mt-3'>
				<Col sm={12} md={8} lg={6}>
					<Carousel interval={2000}
						onSlide={(index) =>
							this.setState({ activeItem: menu[index] })
						}
					>
						{menu.map((item) => (
							<Carousel.Item key={item.id}>
								<img
									className='d-block w-100'
									src={item.image}
									alt={item.name}
								/>
								<Carousel.Caption>
									<h3>{item.name}</h3>
								</Carousel.Caption>
							</Carousel.Item>
						))}
					</Carousel>
					<p className='text-center mt-2'>
						Piatto in evidenza:{' '}
						<strong>{this.state.activeItem.name}</strong>
					</p>
				</Col>
			</Row>
		);
	}
}

export default MenuShow;
