import { Alert, Container } from 'react-bootstrap';
import { Link } from 'react-router';

function NotFound() {
	return (
		<Container className='my-5'>
			<Alert variant='warning'>Pagina non trovata.</Alert>
			<Link to='/' className='btn btn-secondary'>
				Torna all'elenco
			</Link>
		</Container>
	);
}

export default NotFound;