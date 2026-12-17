import {
	Container,
	Card,
	Button,
	Alert,
	Row,
	Col,
	Spinner,
} from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import FetchSpinner from './common/FetchSpinner';
import { useParams, useNavigate, Link, replace } from 'react-router';
import { deleteUsers } from '../modules/usersSlice';
import { useUsers } from '../modules/useUsers';
import FetchError from './common/FetchError';
import UserNotFound from './common/UserNotFound';

const UserDetails = () => {
	const { userId } = useParams();
	const navigate = useNavigate();
	const dispatch = useDispatch();
	const { users, isLoading, isError } = useUsers();

	if (isLoading) {
		return (
			<Container className='text-center'>
				<FetchSpinner />
			</Container>
		);
	}

	if (isError) {
		return (
			<Container>
				<FetchError error={isError} />
			</Container>
		);
	}

	const user = users.find((user) => String(user.id) === userId);

	if (!user) return <UserNotFound userId={userId} />;

	const handleDelete = () => {
		dispatch(deleteUsers([user.id]));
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
					<Link
						to={`/users/${user.id}/edit`}
						className='btn btn-outline-secondary mt-3 me-2'
					>
						Modifica utente
					</Link>
					<Button
						variant='outline-danger'
						className='mt-3 me-2'
						onClick={handleDelete}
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
