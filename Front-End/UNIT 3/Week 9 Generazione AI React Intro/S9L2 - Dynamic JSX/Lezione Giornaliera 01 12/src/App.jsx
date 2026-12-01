import './App.css';
import { Container, Row, Col } from 'react-bootstrap';
{
	/* import del components */
}
import Regards from './components/Regards';
import Footer from './components/fixedComponents/Footer';
import Header from './components/fixedComponents/Header';
import UsersList from './components/UsersList';
import Counter from './components/Counter';
import Lamp from './components/Lamp';
import Catalog from './components/Catalog';

function App() {
	return (
		<>
			<Header />
			<Container as='main'>
				<Row className='g-4'>
					<Col md={6}>
						<Regards
							userName='Pippo'
							bookList={['Il nome della rosa', 'Novecento']}
						/>
					</Col>
					<Col md={6}>
						<Regards />
					</Col>
				</Row>
				<Row className='mt-2'>
					<Col>
						<UsersList />
					</Col>
				</Row>
				<Catalog />
				<Row className='g-4 my-2'>
					<Col lg={6}>
						<Counter />
					</Col>
					<Col lg={6}>
						<Lamp />
					</Col>
				</Row>
			</Container>
			<Footer />
		</>
	);
}

export default App;
