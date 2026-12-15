import { Container, ListGroup } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import { Link } from 'react-router';
import FavouriteButton from './FavouriteButton';

const Favourites = () => {
	// Tutta la pagina vive sullo store: nessuna prop in arrivo, nessuna fetch
	const favourites = useSelector((state) => state.favourites.list);

	return (
		<Container className='my-4'>
			<h1 className='mb-4'>Aziende preferite</h1>

			{favourites.length === 0 ? (
				<p>
					Non hai ancora salvato aziende.{' '}
					<Link to='/'>Vai alla ricerca</Link>
				</p>
			) : (
				<ListGroup>
					{favourites.map((azienda) => (
						// il nome dell'azienda e' unico nella lista: key stabile
						<ListGroup.Item
							key={azienda}
							className='d-flex align-items-center gap-2'
						>
							<FavouriteButton companyName={azienda} />
							<Link to={`/company/${encodeURIComponent(azienda)}`}>
								{azienda}
							</Link>
						</ListGroup.Item>
					))}
				</ListGroup>
			)}
		</Container>
	);
};

export default Favourites;
