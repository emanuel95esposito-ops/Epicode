import { Alert, Button, Container, ListGroup } from 'react-bootstrap';
import { Link } from 'react-router';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { rimuovi } from '../redux/savedSlice';

function Favourites() {
	const preferiti = useAppSelector((state) => state.saved.elenco);
	const dispatch = useAppDispatch();

	if (preferiti.length === 0) {
		return (
			<Container className='my-4'>
				<Alert variant='info'>Non hai ancora salvato nessun articolo.</Alert>
				<Link to='/' className='btn btn-secondary'>
					Torna all'elenco
				</Link>
			</Container>
		);
	}

	return (
		<Container className='my-4'>
			<h1 className='mb-4'>I tuoi preferiti</h1>

			<ListGroup>
				{preferiti.map((preferito) => (
					<ListGroup.Item
						key={preferito.id}
						className='d-flex justify-content-between align-items-center'
					>
						<div>
							<Link to={`/articoli/${preferito.id}`}>{preferito.title}</Link>
							<div className='text-muted small'>{preferito.news_site}</div>
						</div>

						<Button
							variant='outline-danger'
							size='sm'
							onClick={() => dispatch(rimuovi(preferito.id))}
						>
							Togli
						</Button>
					</ListGroup.Item>
				))}
			</ListGroup>
		</Container>
	);
}

export default Favourites;