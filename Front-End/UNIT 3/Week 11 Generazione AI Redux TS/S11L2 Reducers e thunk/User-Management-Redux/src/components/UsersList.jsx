import { useState } from 'react';
import { Container, Table, Button, Alert, Form } from 'react-bootstrap';
import FetchSpinner from './common/FetchSpinner';
import FetchError from './common/FetchError';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useSearchParams } from 'react-router';
import { deleteUsers } from '../modules/usersSlice';
import { useUsers } from '../modules/useUsers';

const UsersList = () => {
	const { users, isLoading, fetchError } = useUsers();

	// Stato dell'eliminazione, da usersSlice
	const { isDeleting, deleteError } = useSelector((state) => state.users);
	const dispatch = useDispatch();

	// Id delle righe selezionate, stato locale (serve solo qui)
	const [checkedIds, setCheckedIds] = useState([]);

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

	// Cancellazione dopo una ricerca: include solo gli utenti visibili, per evitare di cancellare utenti non presenti nel filtro
	const isToDelete = filteredUsers
		.map((user) => user.id)
		.filter((id) => checkedIds.includes(id));

	// Toggle per inserire/rimuovere utenti dalla lista di cancellazione
	const toggleUser = (id) => {
		setCheckedIds((prevState) =>
			prevState.includes(id)
				? prevState.filter((checkedId) => checkedId !== id)
				: [...prevState, id],
		);
	};

	return (
		<Container>
			<h2>Elenco utenti</h2>
			{deleteError && <FetchError error={deleteError} />}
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

			{/* Button per l'eliminazione multipla */}
			<Button
				variant='danger'
				className='mb-3'
				disabled={isDeleting || isToDelete.length === 0}
				onClick={() => dispatch(deleteUsers(isToDelete))}
			>
				{isDeleting
					? 'Eliminazione in corso'
					: `Elimina ${isToDelete.length} utenti`}
			</Button>
			{filteredUsers.length === 0 ? (
				<Alert variant='info'>Nessun utente presente</Alert>
			) : (
				<Table striped bordered hover responsive>
					<thead>
						<tr>
							<th>Seleziona per eliminare</th>
							<th>Nome completo</th>
							<th>Username</th>
							<th>Email</th>
							<th className='text-center'>Azioni</th>
						</tr>
					</thead>
					<tbody>
						{filteredUsers.map((user) => (
							<tr key={user.id}>
								<Form.Check
									aria-label={`Seleziona ${user.name}`}
									checked={checkedIds.includes(user.id)}
									onChange={() => toggleUser(user.id)}
								/>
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
									<Link
										to={`/users/${user.id}/edit`}
										className='btn btn-sm btn-outline-secondary me-2'
									>
										Modifica
									</Link>
									<Button
										variant='outline-danger'
										size='sm'
										disabled={isDeleting}
										onClick={() =>
											dispatch(deleteUsers([user.id]))
										}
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
