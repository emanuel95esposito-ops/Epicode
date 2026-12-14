import { Col, Row } from 'react-bootstrap';
import { Link } from 'react-router';
import FavouriteButton from './FavouriteButton';

const Job = ({ job }) => (
	<Row className='riga-offerta mx-0 mt-3 p-3 align-items-center'>
		<Col xs={2} md={1}>
			<FavouriteButton job={job} />
		</Col>
		<Col xs={10} md={4}>
			<Link to={`/company/${encodeURIComponent(job.company_name)}`}>
				{job.company_name}
			</Link>
		</Col>
		<Col xs={12} md={7}>
			<a href={job.url} target='_blank' rel='noreferrer'>
				{job.title}
			</a>
		</Col>
	</Row>
);

export default Job;
