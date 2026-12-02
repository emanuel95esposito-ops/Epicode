import { Component } from 'react';
import { Row, Col, Form, Button, Alert } from 'react-bootstrap';

const initialState = {
	name: '',
	phone: '',
	numberGuest: '',
	smoking: false,
	dateBook: '',
	specialRequests: '',
};

const minDate = () => {
	const d = new Date();
	d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
	return d.toISOString().slice(0, 16);
};

const formatDate = (dateValue) => {
	const [anno, mese, giorno] = dateValue.split('T')[0].split('-');
	return `${giorno}/${mese}/${anno}`;
};

class BookingForm extends Component {
	state = {
		booking: initialState,
		lastBooking: null,
	};

	handleChange = (formControl) => {
		const { name, value, type, checked } = formControl.target;
		this.setState((prevState) => ({
			booking: {
				...prevState.booking, // lascia invariati gli altri campi
				[name]: type === 'checkbox' ? checked : value, // aggiorna solo il campo modificato
			},
		}));
	};

	handleSubmit = (e) => {
		e.preventDefault();
        if (this.state.booking.numberGuest === '') {
            alert('Il numero di spiti non può essere vuoto!');
            return;
        }
		const newBooking = {
			...this.state.booking,
			dateBook: formatDate(this.state.booking.dateBook),
		};
		console.log('Prenotazione:', newBooking); // Al posto del console.log ci andrebbe la chiamata alla fetch POST
		this.setState({ lastBooking: newBooking, booking: initialState });
	};

	render() {
		const { booking, lastBooking } = this.state; // Destrutturazione dello stato

		return (
			<Row className='justify-content-center mt-3' id='booking'>
				<Col sm={12} md={8} lg={6}>
					<h3 className='text-center'>Prenota un tavolo</h3>
					<Form onSubmit={this.handleSubmit}>
						<Form.Group className='mb-3' controlId='name'>
							<Form.Label>Prenotazione a nome di</Form.Label>
							<Form.Control
								type='text'
								name='name'
								value={booking.name} // Equivale a this.state.booking.name
								onChange={this.handleChange}
								placeholder='Nome del titolare della prenotazione'
								required
							/>
						</Form.Group>
						<Form.Group className='mb-3' controlId='phone'>
							<Form.Label>Numero di telefono</Form.Label>
							<Form.Control
								type='tel'
								name='phone'
								value={booking.phone} // Equivale a this.state.booking.phone
								onChange={this.handleChange}
								placeholder='Numero di telefono'
								required
							/>
						</Form.Group>
						<Form.Group className='mb-3' controlId='numberGuest'>
							<Form.Label>Numero di ospiti</Form.Label>
							<Form.Select
								name='numberGuest'
								value={booking.numberGuest}
								onChange={this.handleChange}
							>
                                <option value='' selected></option>
								{[1, 2, 3, 4, 5, 6, 7].map((n) => (
									<option key={n} value={n}>
										{n}
									</option>
								))}
							</Form.Select>
						</Form.Group>
						<Form.Group className='mb-3' controlId='smoking'>
							<Form.Check
								type='checkbox'
								name='smoking'
								label='Tavolo fumatori'
								checked={booking.smoking}
								onChange={this.handleChange}
							/>
						</Form.Group>
						<Form.Group className='mb-3' controlId='dateBook'>
							<Form.Label>Data della prenotazione</Form.Label>
							<Form.Control
								type='datetime-local'
								name='dateBook'
								min={minDate()}
								value={booking.dateBook}
								onChange={this.handleChange}
								required
							/>
						</Form.Group>
						<Form.Group
							className='mb-3'
							controlId='specialRequests'
						>
							<Form.Label>Richieste particolari</Form.Label>
							<Form.Control
								as='textarea'
								rows={4}
								name='specialRequests'
								value={booking.specialRequests}
								onChange={this.handleChange}
							/>
						</Form.Group>
						<Button variant='primary' type='submit'>
							INVIA
						</Button>
					</Form>

					{/* Anteprima dello stato */}
					<p className='mt-3 small text-body-secondary'>
						Stato attuale: {booking.name || '-'},{' '}
						{booking.numberGuest} ospiti,{' '}
						{booking.smoking ? 'fumatori' : ''}
					</p>

					{lastBooking && (
						<Alert variant='success'>
							Prenotazione registrata a nome di{' '}
							<strong>{lastBooking.name}</strong> per{' '}
							{lastBooking.numberGuest} persone.
						</Alert>
					)}
				</Col>
			</Row>
		);
	}
}

export default BookingForm;
