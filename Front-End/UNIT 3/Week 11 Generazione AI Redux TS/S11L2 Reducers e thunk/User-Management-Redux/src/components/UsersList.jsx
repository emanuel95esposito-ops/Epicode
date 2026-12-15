import {
	Container,
	Table,
	Button,
	Alert,
	Form,
} from 'react-bootstrap';
import FetchSpinner from './common/FetchSpinner';
import FetchError from './common/FetchError';
import { Link, useSearchParams } from 'react-router';

const UsersList = ({ users, isLoading, fetchError, onDelete }) => {
	const [params, setParams] = useSearchParams();
	const q = params.get('q') ?? '';

	if (isLoading) {
		return (
			<Container className='text-center py-3'>
				<FetchSpinner />
			</Container>
		);
	}

	if (fetchError) {
		return (
			<Container>
				<FetchError error={fetchError} />
			</Container>
		);
	}

	const filteredUsers = users.filter((user) =>
		user.name.toLowerCase().includes(q.toLowerCase()),
	);

	return (
		<Container>
			<h2>Elenco utenti</h2>
			<Form.Group className='mb-3' controlId='q'>
				<Form.Label>Cerca per nome</Form.Label>
				<Form.Control
					type='search'
					value={q}
					onChange={(e) =>
						setParams(e.target.value ? { q: e.target.value } : {}, {
							replace: true,
						})
					}
				/>
			</Form.Group>
			{filteredUsers.length === 0 ? (
				<Alert variant='info'>Nessun utente presente</Alert>
			) : (
				<Table striped bordered hover responsive>
					<thead>
						<tr>
							<th>Nome completo</th>
							<th>Username</th>
							<th>Email</th>
							<th className='text-center'>Azioni</th>
						</tr>
					</thead>
					<tbody>
						{filteredUsers.map((user) => (
							<tr key={user.id}>
								<td>{user.name}</td>
								<td>{user.username}</td>
								<td>{user.email}</td>
								<td className='text-center text-nowrap'>
									<Link
										to={`/users/${user.id}`}
										className='btn btn-sm btn-outline-primary me-2'
									>
										Dettagli
									</Link>
									<Button
										variant='outline-danger'
										size='sm'
										onClick={() => onDelete(user.id)}
									>
										Elimina
									</Button>
								</td>
							</tr>
						))}
					</tbody>
				</Table>
			)}
		</Container>
	);
};

export default UsersList;
