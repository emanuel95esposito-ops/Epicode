import { useRef, useState } from 'react';
import { Alert, Container, Form, Spinner } from 'react-bootstrap';
import { API_URL } from '../api';
import Job from './Job';

const JobSearch = () => {
	const [query, setQuery] = useState('');
	const [jobs, setJobs] = useState([]);
	const [isLoading, setIsLoading] = useState(false);
	const [fetchError, setFetchError] = useState(null);
	// la richiesta in corso, per poterla annullare se ne parte un'altra
	const controller = useRef(null);

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (!query.trim()) return;

		// senza questo due invii ravvicinati lasciano due richieste aperte:
		// la piu' lenta arriverebbe per ultima e sovrascriverebbe i risultati
		controller.current?.abort();
		const corrente = new AbortController();
		controller.current = corrente;

		setIsLoading(true);
		setFetchError(null);
		try {
			const response = await fetch(
				`${API_URL}?search=${encodeURIComponent(query)}&limit=20`,
				{ signal: corrente.signal },
			);
			if (!response.ok)
				throw new Error(`Errore nella ricerca: ${response.status}`);
			const { data } = await response.json();
			setJobs(data);
		} catch (err) {
			if (err.name !== 'AbortError') setFetchError(err.message);
		} finally {
			if (!corrente.signal.aborted) setIsLoading(false);
		}
	};

	return (
		<Container className='my-4'>
			<h1 className='mb-4'>Cerca un lavoro da remoto</h1>
			<Form onSubmit={handleSubmit}>
				<Form.Control
					type='search'
					placeholder='Scrivi e premi Invio (es. react)'
					value={query}
					onChange={(e) => setQuery(e.target.value)}
				/>
			</Form>

			{isLoading && (
				<div className='mt-4'>
					<Spinner animation='border' role='status' />
					<span className='ms-2'>Caricamento...</span>
				</div>
			)}

			{fetchError && (
				<Alert variant='danger' className='mt-4'>
					{fetchError}
				</Alert>
			)}

			{!isLoading && !fetchError && jobs.length === 0 && query && (
				<p className='mt-4'>Nessuna offerta trovata.</p>
			)}

			{jobs.map((job) => (
				<Job key={job._id} job={job} />
			))}
		</Container>
	);
};

export default JobSearch;
