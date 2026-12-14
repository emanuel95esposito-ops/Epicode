import './App.css';
import { Routes, Route, Link } from 'react-router';
import { Container, Row, Col } from 'react-bootstrap';
import BookStore from './components/BookStore';
import Cart from './components/Cart';
import CartIndicator from './components/CartIndicator';
import Footer from './components/Footer';

function App() {
	return (
		<Container fluid className='epizon-container'>
			<Row className='align-items-center background-div'>
				<Col xs={8}>
					<Link to='/'>
						<h1>BOOK STORE</h1>
					</Link>
				</Col>
				<Col xs={4}>
					{/* CartIndicator e Cart non si passano nulla, leggono entrambi dallo store */}
					<CartIndicator />
				</Col>
			</Row>
			<Routes>
				<Route path='/' element={<BookStore />} />
				<Route path='/cart' element={<Cart />} />
			</Routes>
			<Footer />
		</Container>
	);
}

export default App;
