import { useState, useEffect } from 'react';
import {
	Container,
	Card,
	Button,
	Alert,
	Row,
	Col,
	Spinner,
} from 'react-bootstrap';
import FetchSpinner from './common/FetchSpinner';
import { useParams, useNavigate, Link, replace } from 'react-router';

const UserDetails = ({ users, onDelete }) => {
	const FETCH_URL = 'https://jsonplaceholder.typicode.com/users';

	const { userId } = useParams();
	const navigate = useNavigate();

	const actualUser = users.find((user) => String(user.id) === userId);

	const [remoteUser, setRemoteUser] = useState({ id: null, user: null });

	useEffect(() => {
		if (actualUser) return;

		const controller = new AbortController();
		const loadUser = async () => {
			try {
				const response = await fetch(`${FETCH_URL}/${userId}`, {
					signal: controller.signal,
				});
				if (!response.ok)
					throw new Error(
						`Errore fetch ${response.status}: ${response.text}`,
					);
				setRemoteUser({ id: userId, user: await response.json() });
			} catch (err) {
				if (err.name !== 'AbortError')
					setRemoteUser({ id: userId, user: null });
			}
		};
		loadUser();
	}, [userId, actualUser]);

	const user =
		actualUser ?? (remoteUser.id === userId ? remoteUser.user : null);
	const isLoading = !actualUser && remoteUser.id !== userId;

	if (isLoading) {
		return (
			<Container className='text-center'>
				<FetchSpinner />
			</Container>
		);
	}

	if (!user) {
		return (
			<Container>
				<Alert variant='warning'>
					Nessun utente trovato con id <strong>{userId}</strong>.
					Torna alla <Link to='/users'>Lista utenti</Link>
				</Alert>
			</Container>
		);
	}

	const deleteUser = () => {
		onDelete(user.id);
		navigate('/users', { replace: true });
	};

	return (
		<Container>
			<Card className='shadow-sm'>
				<Card.Body>
					<Card.Title as='h2'>{user.name}</Card.Title>
					<Card.Subtitle className='mb-3 text-body-secondary'>
						@{user.username}
					</Card.Subtitle>
					<Row>
						<Col md={6}>
							<h5>Contatti</h5>
							<p className='mb-1'>Email: {user.email}</p>
							<p className='mb-1'>
								Telefono: {user.phone || '-'}
							</p>
							<p className='mb-1'>
								Sito web: {user.website || '-'}{' '}
							</p>
						</Col>
						<Col md={6}>
							<h5>Indirizzo</h5>
							{user.address ? (
								<p className='mb-1'>
									{user.address.street}, {user.address.suite}
									<br />
									{user.address.city} - {user.address.zipcode}
								</p>
							) : (
								<p className='text-info'>
									Indirizzo non disponibile
								</p>
							)}
						</Col>
					</Row>
					<Button
						variant='outline-danger'
						className='mt-3 me-2'
						onClick={deleteUser}
					>
						Elimina utente
					</Button>
					<Button
						variant='primary'
						className='mt-3'
						onClick={() => navigate(-1)}
					>
						Torna indietro
					</Button>
				</Card.Body>
			</Card>
		</Container>
	);
};

export default UserDetails;
