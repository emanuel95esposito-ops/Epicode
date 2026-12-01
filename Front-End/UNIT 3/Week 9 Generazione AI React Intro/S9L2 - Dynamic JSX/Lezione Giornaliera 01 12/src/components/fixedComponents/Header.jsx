import { Container, Row, Col } from 'react-bootstrap';
import Navigation from './Navigation';

const Header = () => {
	return (
		<header className='bg-dark text-light mb-4'>
			<Container className='py-3'>
				<Row className='align-items-center'>
					<Col lg={6}>
						<h1 className='mb-0'>REACT BOOTSTRAP</h1>
					</Col>
					<Col lg={6} className='text-lg-end'>
						<p className='mb-0'>React BootStrap e map(), state</p>
					</Col>
				</Row>
			</Container>
			{/* Inserimento della navbar dentro header */}
			<Navigation />
		</header>
	);
};

export default Header;
