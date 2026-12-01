import { Container } from 'react-bootstrap';

const Welcome = () => {
	return (
		<Container fluid as='section' className='bg-light text-center py-4'>
			<h1 className='h2'>Benvenuti in EpiBooks!</h1>
			<p className='text-secondary mb-0'>
				Il catalogo dei libri fantasy
			</p>
		</Container>
	);
};

export default Welcome;