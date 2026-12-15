import './App.css';
import { useEffect } from 'react';
import { Routes, Route, Link, NavLink } from 'react-router';
import { Container, Row, Col, Nav } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import BookStore from './components/BookStore';
import Cart from './components/Cart';
import Catalog from './components/Catalog';
import Footer from './components/Footer';
import CartIndicator from './components/CartIndicator';
import { fetchBooks } from './redux/booksSlice';

const App = () => {
	const dispatch = useDispatch();
	useEffect(() => {
		const promise = dispatch(fetchBooks());
		return () => promise.abort();
	}, [dispatch]);

	return (
		<Container fluid className='epizon-container'>
			<Row className='align-items-center background-div'>
				<Col md={5}>
					<Link to='/'>
						<h2>BOOK STORE</h2>
					</Link>
				</Col>
				<Col md={3}>
					<Nav>
						<Nav.Link as={NavLink} to='/' end>
							Negozio
						</Nav.Link>
						<Nav.Link as={NavLink} to='/catalog' end>
							Catalogo (query RTK)
						</Nav.Link>
					</Nav>
				</Col>
				<Col md={4}>
					<CartIndicator />
				</Col>
			</Row>
			<Footer />
			<Routes>
				<Route path='/' element={<BookStore />} />
				<Route path='/cart' element={<Cart />} />
				<Route path='/catalog' element={<Catalog />} />
			</Routes>
		</Container>
	);
};

export default App;
