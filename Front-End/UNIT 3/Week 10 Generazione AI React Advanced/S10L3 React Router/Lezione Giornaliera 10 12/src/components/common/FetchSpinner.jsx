import { Spinner } from 'react-bootstrap';

const FetchSpinner = () => {
	return (
		<Spinner animation='border' role='status'>
			<span className='visually-hidden'>Caricamento...</span>
		</Spinner>
	);
};

export default FetchSpinner;
