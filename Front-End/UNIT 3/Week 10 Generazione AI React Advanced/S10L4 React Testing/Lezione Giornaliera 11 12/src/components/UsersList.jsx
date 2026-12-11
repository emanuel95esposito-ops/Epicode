import { useState, useEffect } from 'react';
import { Alert, Form, ListGroup, Spinner } from 'react-bootstrap';

const FETCH_URL = 'https://jsonplaceholder.typicode.com/users';

const UsersList = () => {
	const [users, setUsers] = useState([]);
	const [isLoading, setIsLoading] = useState(true);
	const [fetchError, setFetchError] = useState(null);
	const [query, setQuery] = useState('');
	const [userId, setUserId] = useState(null);

	useEffect(() => {
		const controller = new AbortController();
		const loadUsers = async () => {
			try {
				const response = await fetch(FETCH_URL, {
					signal: controller.signal,
				});
				if (!response.ok)
					throw new Error(
						`${response.status}`,
					);
				setUsers(await response.json());
			} catch (err) {
				if (err.name !== 'AbortError') setFetchError(err.message);
			} finally {
				if (!controller.signal.aborted) setIsLoading(false);
			}
		};
		loadUsers();
		return () => controller.abort();
	}, []);

	const filteredUsers = users.filter((user) =>
		user.name.toLowerCase().includes(query.toLowerCase()),
	);

	return (
		<section className='p-3'>
			<h2>Lista utenti</h2>
			<Form.Group className='mb-3' controlId='cerca-utente'>
				<Form.Label>Cerca un utente</Form.Label>
				<Form.Control
					type='search'
					value={query}
					onChange={(e) => setQuery(e.target.value)}
				/>
			</Form.Group>
			{isLoading && (
				<Spinner animation='border' role='status'>
					<span className='visually-hidden'>Caricamento...</span>
				</Spinner>
			)}
			{fetchError && (
				<Alert variant='danger'>
					Errore nel caricamento: HTTP {fetchError}
				</Alert>
			)}
			<ListGroup as='ul'>
				{filteredUsers.length === 0 && (
					<Alert variant='danger'>Nessun utente trovato</Alert>
				)}
				{filteredUsers.map((user) => (
					<ListGroup.Item
						key={user.id}
						action
						as='li'
						active={user.id === userId}
						onClick={() => setUserId(user.id)}
					>
						{user.name}
					</ListGroup.Item>
				))}
			</ListGroup>
		</section>
	);
};

export default UsersList;
