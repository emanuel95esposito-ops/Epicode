import { useRef, useState } from 'react';
import { Alert, Container, Form, Spinner } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { searchJobs } from '../redux/jobsSlice';
import Job from './Job';

const JobSearch = () => {
	const [query, setQuery] = useState('');
	const { results, isLoading, fetchError } = useSelector((state) => state.jobs);
	const dispatch = useDispatch();
	// la ricerca in corso, per poterla annullare se ne parte un'altra
	const richiesta = useRef(null);

	const handleSubmit = (e) => {
		e.preventDefault();
		if (!query.trim()) return;

		// dispatch di un thunk restituisce una promise con .abort():
		// e' cosi' che si annulla la ricerca precedente
		richiesta.current?.abort();
		richiesta.current = dispatch(searchJobs(query));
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

			{!isLoading && !fetchError && results.length === 0 && query && (
				<p className='mt-4'>Nessuna offerta trovata.</p>
			)}

			{results.map((job) => (
				<Job key={job._id} job={job} />
			))}
		</Container>
	);
};

export default JobSearch;
