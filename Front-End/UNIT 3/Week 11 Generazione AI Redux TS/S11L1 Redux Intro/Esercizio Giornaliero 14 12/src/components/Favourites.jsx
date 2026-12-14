import { Container } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import { Link } from 'react-router';
import Job from './Job';

const Favourites = () => {
	// Tutta la pagina vive sullo store: nessuna prop in arrivo, nessuna fetch
	const favourites = useSelector((state) => state.favourites.content);

	return (
		<Container className='my-4'>
			<h1 className='mb-4'>I tuoi preferiti</h1>

			{favourites.length === 0 ? (
				<p>
					Non hai ancora salvato offerte.{' '}
					<Link to='/'>Vai alla ricerca</Link>
				</p>
			) : (
				favourites.map((job) => <Job key={job._id} job={job} />)
			)}
		</Container>
	);
};

export default Favourites;
