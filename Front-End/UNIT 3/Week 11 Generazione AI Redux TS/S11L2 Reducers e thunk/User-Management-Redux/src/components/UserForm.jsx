import { Container, Form, Button } from 'react-bootstrap';
import { useState } from 'react';
import FetchError from './common/FetchError';

const UserForm = ({
	title,
	submitLabel,
	initialData,
	onSubmit,
	isSaving,
	isError,
}) => {
	const [formData, setFormData] = useState(initialData);
	const [validate, setValidate] = useState(false);

	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormData((prevData) => ({ ...prevData, [name]: value }));
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		const myForm = e.currentTarget;
		if (myForm.checkValidity() === false) {
			e.stopPropagation();
			setValidate(true);
			return;
		}

		onSubmit(formData);
	};

	return (
		<Container>
			<h2 className='mb-3'>{title}</h2>
			{isError && <FetchError error='Salvataggio non riuscito' />}
			<Form noValidate validated={validate} onSubmit={handleSubmit}>
				<Form.Group className='mb-3' controlId='name'>
					<Form.Label>Nome completo</Form.Label>
					<Form.Control
						required
						type='text'
						name='name'
						value={formData.name}
						onChange={handleChange}
					/>
				</Form.Group>
				<Form.Group className='mb-3' controlId='username'>
					<Form.Label>Username</Form.Label>
					<Form.Control
						required
						type='text'
						name='username'
						value={formData.username}
						onChange={handleChange}
					/>
				</Form.Group>
				<Form.Group className='mb-3' controlId='email'>
					<Form.Label>Email</Form.Label>
					<Form.Control
						required
						type='email'
						name='email'
						value={formData.email}
						onChange={handleChange}
					/>
				</Form.Group>
				<Form.Group className='mb-3' controlId='phone'>
					<Form.Label>Telefono</Form.Label>
					<Form.Control
						type='tel'
						name='phone'
						value={formData.phone}
						onChange={handleChange}
					/>
				</Form.Group>
				<Form.Group className='mb-3' controlId='website'>
					<Form.Label>Sito web</Form.Label>
					<Form.Control
						type='url'
						name='website'
						placeholder='https://...'
						value={formData.website}
						onChange={handleChange}
					/>
				</Form.Group>
				<Button
					type='submit'
					variant='success'
					className='me-2'
					disabled={isSaving}
				>
					{isSaving ? 'Salvataggio in corso...' : submitLabel}
				</Button>
			</Form>
		</Container>
	);
};

export default UserForm;
