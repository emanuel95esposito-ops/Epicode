import { Col, Row } from 'react-bootstrap';
import { Link } from 'react-router';
import FavouriteButton from './FavouriteButton';

// La stella sta accanto al nome dell'azienda, non alla riga:
// il preferito e' l'azienda, e tutte le sue offerte la mostrano accesa.
const Job = ({ job }) => (
	<Row className='riga-offerta mx-0 mt-3 p-3 align-items-center'>
		<Col xs={12} md={4} className='d-flex align-items-center gap-2'>
			<FavouriteButton companyName={job.company_name} />
			<Link to={`/company/${encodeURIComponent(job.company_name)}`}>
				{job.company_name}
			</Link>
		</Col>
		<Col xs={12} md={8}>
			<a href={job.url} target='_blank' rel='noreferrer'>
				{job.title}
			</a>
		</Col>
	</Row>
);

export default Job;
