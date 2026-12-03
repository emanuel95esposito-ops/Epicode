import { Component } from 'react';
import { Row, Col, ListGroup, Spinner, Alert, Button } from 'react-bootstrap';
import { APIURL } from '../assets/data/api';

const bookDate = new Intl.DateTimeFormat('it-IT', {
	dateStyle: 'full',
	timeStyle: 'short',
});

class BookingList extends Component {
	state = {
		reservations: [],
		isLoading: false,
		fetchError: null,
	};

	controller = null; // Servirà per annullare eventuali richieste in sospeso se il component viene smontato

	getList = async () => {
		this.controller?.abort();
		this.controller = new AbortController();

		const { signal } = this.controller;

		this.setState({ isLoading: true, fetchError: null });

		try {
			const response = await fetch(APIURL, { signal });
			if (!response.ok)
				throw new Error(`HTTP ${response.status}: ${response.text()}`);
			this.setState({ reservations: await response.json() });
		} catch (err) {
			if (err.name !== 'AbortError')
				this.setState({ fetchError: err.message });
			console.log(this.state.fetchError);
		} finally {
			if (!signal.aborted) this.setState({ isLoading: false });
		}
	};

	deleteBooking = async (reservationId) => {
		try {
			const response = await fetch(APIURL + reservationId, {
				method: 'DELETE',
			});
			// this.getList(); // Funziona ma è più lenta
			this.setState((prevState) => ({
				reservations: prevState.reservations.filter(
					(r) => r._id !== reservationId,
				),
			}));
		} catch (err) {
			this.setState({
				fetchError: `Cancellazione non riuscita: ${err.message}`,
			});
		}
	};

	componentDidMount() {
		this.getList();
	}

	componentDidUpdate(prevProps, prevState) {
		if (prevState.reservations !== this.state.reservations) {
			console.log(this.state.reservations);
		}
	}

	componentWillUnmount() {
		this.controller?.abort();
	}

	render() {
		const { reservations, isLoading, fetchError } = this.state;
		return (
			<Row className='justify-content-center mt-3'>
				<Col sm={12} md={8} lg={6}>
					<div className='d-flex justify-content-between align-items-center mb-2'>
						<h3 className='mb-0'>Lista prenotazioni</h3>
						<Button
							variant='outline-primary'
							size='sm'
							onClick={this.getList}
							disabled={isLoading}
						>
							Aggiorna
						</Button>
					</div>
					{isLoading && (
						<div className='text-center my-3'>
							<Spinner
								animation='border'
								variant='primary'
								role='status'
							>
								<span className='visually-hidden'>
									Caricamento...
								</span>
							</Spinner>
						</div>
					)}
					{fetchError && (
						<Alert variant='danger'>
							Errore nel caricamento: {fetchError}
						</Alert>
					)}
					{!isLoading && !fetchError && reservations.length === 0 && (
						<Alert variant='info'>
							Nessuna prenotazione presente
						</Alert>
					)}

					<ListGroup>
						{reservations.map((item) => (
							<ListGroup.Item
								key={item._id}
								className='d-flex justify-content-between gap-2'
							>
								<div>
									<strong>{item.name}</strong> -{' '}
									{item.numberOfPeople} persone <br />
									{bookDate.format(new Date(item.dateTime))}
									{item.specialRequests && (
										<>
											<br />
											<small>
												Richieste:{' '}
												{item.specialRequests}
											</small>
										</>
									)}
								</div>
								<Button
									variant='light'
									aria-label={`Elimina la prenotazione di ${item.name}`}
									onClick={() => this.deleteBooking(item._id)}
								>
									❌
								</Button>
							</ListGroup.Item>
						))}
					</ListGroup>
				</Col>
			</Row>
		);
	}
}

export default BookingList;
