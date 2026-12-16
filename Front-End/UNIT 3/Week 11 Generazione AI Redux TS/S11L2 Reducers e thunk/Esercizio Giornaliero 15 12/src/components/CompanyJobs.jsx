import { useParams } from 'react-router';
import { Alert, Container, Spinner } from 'react-bootstrap';
import { useGetJobsByCompanyQuery } from '../redux/jobsApi';
import Job from './Job';

const CompanyJobs = () => {
	const { companyName } = useParams();
	// l'hook fa tutto: parte da solo, rifa' la richiesta quando cambia
	// companyName e tiene in cache quello che ha gia' scaricato
	const {
		data: jobs = [],
		isLoading,
		error,
	} = useGetJobsByCompanyQuery(companyName);

	// error non e' una stringa: e' { status, data } quando il server risponde
	// male, { status: 'FETCH_ERROR', error } quando la rete non risponde
	const fetchError =
		error && (error.error ?? `Errore nel caricamento: ${error.status}`);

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