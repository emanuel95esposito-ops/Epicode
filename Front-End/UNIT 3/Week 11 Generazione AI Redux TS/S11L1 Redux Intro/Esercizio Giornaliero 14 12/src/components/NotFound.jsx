import { Container } from 'react-bootstrap';
import { Link } from 'react-router';

const NotFound = () => (
	<Container className='my-5'>
		<h1>Pagina non trovata</h1>
		<Link to='/'>Torna alla ricerca</Link>
	</Container>
);

export default NotFound;
