import { ListGroup, Alert, Spinner } from 'react-bootstrap';
import { useFetchUsers } from '../modules/useFetchUsers';

const FETCH_URL = 'https://jsonplaceholder.typicode.com/users';

const ListUsers = () => {
	const { users, isLoading, fetchError } = useFetchUsers(FETCH_URL);

	return (
		<>
			{isLoading && (
				<Spinner animation='border' role='status'>
					<span className='visually-hidden'>Caricamento...</span>
				</Spinner>
			)}
			{fetchError && <Alert variant='danger'>Errore: {fetchError}</Alert>}
			{!isLoading && !fetchError && users && (
				<ListGroup>
					{users?.map((user) => (
						<ListGroup.Item key={user.id}>
							{user.name}
						</ListGroup.Item>
					))}
				</ListGroup>
			)}
		</>
	);
};

export default ListUsers;
