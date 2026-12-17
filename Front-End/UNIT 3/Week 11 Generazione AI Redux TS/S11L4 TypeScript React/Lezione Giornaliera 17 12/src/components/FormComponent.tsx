import { useState } from 'react';
import type { SubmitEvent, ChangeEvent } from 'react';
import { Row, Col, Button, Form, Alert } from 'react-bootstrap';

interface FormData {
	username: string;
	email: string;
}

const initialState: FormData = { username: '', email: '' };

const FormComponent = () => {
	const [form, setForm] = useState<FormData>(initialState);
	const [saved, setSaved] = useState<FormData | null>(null);

	const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
		const inputName = e.target.name as keyof FormData;
		setForm((prevState) => ({ ...prevState, [inputName]: e.target.value }));
	};

	const submitForm = (e: SubmitEvent<HTMLFormElement>) => {
		e.preventDefault();
		setSaved(form);
		setForm(initialState);
	};

	return (
		<Row className='justify-content-center my-3'>
			<Col xs={12} md={6} lg={4}>
				<h3>Form in React + TypeScript</h3>
				<Form onSubmit={submitForm}>
					<Form.Group className='mb-3' controlId='username'>
						<Form.Label>Nome completo</Form.Label>
						<Form.Control
							type='text'
							name='username'
							value={form.username}
							onChange={handleChange}
							required
						/>
					</Form.Group>
					<Form.Group className='mb-3' controlId='email'>
						<Form.Label>Email</Form.Label>
						<Form.Control
							type='email'
							name='email'
							value={form.email}
							onChange={handleChange}
							required
						/>
					</Form.Group>
					<Button variant='info' type='submit'>
						INVIA
					</Button>
				</Form>
				{saved && (
					<Alert variant='success' className='mt-3'>
						<h4>Dati salvati</h4>
						<p>Nome utente: {saved.username}</p>
						<p>Email: {saved.email}</p>
					</Alert>
				)}
			</Col>
		</Row>
	);
};

export default FormComponent;
