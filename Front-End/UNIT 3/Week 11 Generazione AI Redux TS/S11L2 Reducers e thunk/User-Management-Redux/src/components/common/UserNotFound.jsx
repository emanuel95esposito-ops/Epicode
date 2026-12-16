import { Alert, Container } from 'react-bootstrap';
import { Link } from 'react-router';

const UserNotFound = ({ userId }) => {
	return (
		<Container>
			<Alert variant='warning'>
				Nessun utente trovato con id <strong>{userId}</strong>. Torna
				alla <Link to='/users'>Lista utenti</Link>
			</Alert>
		</Container>
	);
};

export default UserNotFound;
