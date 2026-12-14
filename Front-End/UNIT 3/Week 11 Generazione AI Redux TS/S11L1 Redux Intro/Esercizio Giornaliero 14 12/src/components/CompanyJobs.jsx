import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { Alert, Container, Spinner } from 'react-bootstrap';
import { API_URL } from '../api';
import Job from './Job';

const CompanyJobs = () => {
	const { companyName } = useParams();
	const [jobs, setJobs] = useState([]);
	const [isLoading, setIsLoading] = useState(false);
	const [fetchError, setFetchError] = useState(null);

	useEffect(() => {
		const controller = new AbortController();

		const loadData = async () => {
			setIsLoading(true);
			setFetchError(null);
			try {
				const response = await fetch(
					`${API_URL}?company=${encodeURIComponent(companyName)}`,
					{ signal: controller.signal },
				);
				if (!response.ok)
					throw new Error(`Errore nel caricamento: ${response.status}`);
				const { data } = await response.json();
				setJobs(data);
			} catch (err) {
				if (err.name !== 'AbortError') setFetchError(err.message);
			} finally {
				if (!controller.signal.aborted) setIsLoading(false);
			}
		};
		loadData();

		return () => controller.abort();
	}, [companyName]);

	return (
		<Container className='my-4'>
			<h1 className='mb-4'>Offerte di {companyName}</h1>

			{isLoading && (
				<div>
					<Spinner animation='border' role='status' />
					<span className='ms-2'>Caricamento...</span>
				</div>
			)}

			{fetchError && <Alert variant='danger'>{fetchError}</Alert>}

			{!isLoading && !fetchError && jobs.length === 0 && (
				<p>Nessuna offerta per questa azienda.</p>
			)}

			{jobs.map((job) => (
				<Job key={job._id} job={job} />
			))}
		</Container>
	);
};

export default CompanyJobs;
