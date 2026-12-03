import { Component } from 'react';
import menu from '../assets/data/menu.json';
import { Row, Col, Form, Badge, ListGroup } from 'react-bootstrap';

class MenuSearch extends Component {
	state = {
		query: '',
		preferred: [], // id dei piatti preferiti
	};

	togglePreferred = (id) => {
		this.setState((prevState) => ({
			preferred: prevState.preferred.includes(id)
				? prevState.preferred.filter((p) => p !== id)
				: [...prevState.preferred, id],
		}));
	};

	render() {
		const textSearch = this.state.query.trim().toLowerCase();
		const selectedMenu = menu.filter((item) =>
			item.name.toLowerCase().includes(textSearch),
		);

		return (
			<Row className='justify-content-center mt-3' id='menu'>
				<Col sm={12} md={8} lg={6}>
					<h3>Il menu</h3>
					<Form onSubmit={(e) => e.preventDefault()}>
						<Form.Group className='mb-2' controlId='query'>
							<Form.Label>Cerca un piatto</Form.Label>
							<Form.Control
								type='search'
								placeholder='es. carbonara'
								value={this.state.query}
								onChange={(e) =>
									this.setState({ query: e.target.value })
								}
							/>
						</Form.Group>
					</Form>
					<p className='text-body-secondary'>
						{selectedMenu.length} piatti trovati
					</p>
					<ListGroup>
						{selectedMenu.map((item) => {
							const preferred = this.state.preferred.includes(
								item.id,
							);
							return (
								<ListGroup.Item
									key={item.id}
									action
									active={preferred}
									onClick={() =>
										this.togglePreferred(item.id)
									}
								>
									{item.name}{' '}
									{preferred && (
										<Badge bg='light' text='dark'>
											Preferito
										</Badge>
									)}
								</ListGroup.Item>
							);
						})}
					</ListGroup>
				</Col>
			</Row>
		);
	}
}

export default MenuSearch;
