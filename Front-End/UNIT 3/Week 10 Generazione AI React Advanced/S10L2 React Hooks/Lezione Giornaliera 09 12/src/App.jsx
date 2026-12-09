import './App.css';
import { useState } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { ThemeContext } from './modules/ThemeContext';
import Counter from './components/Counter';
import ListUsers from './components/ListUsers';
import OtherHooks from './components/OtherHooks';

function App() {
	const [actualTheme, setActualTheme] = useState('light');

	const changeTheme = () =>
		setActualTheme((theme) => (theme === 'light' ? 'dark' : 'light'));

	return (
		<ThemeContext value={{ actualTheme, changeTheme }}>
			<div
				data-bs-theme={actualTheme}
				className='bg-body text-body min-vh-100'
			>
				<header className='container-fluid bg-dark py-2 d-flex justify-content-center align-items-center gap-3'>
					<h1 className='text-center text-light mb-0'>REACT HOOKS</h1>
					<Button
						variant='outline-light'
						size='sm'
						onClick={changeTheme}
					>
						Tema {actualTheme === 'light' ? 'scuro' : 'chiaro'}
					</Button>
				</header>
				<Container className='pb-4'>
					<Row className='g-4'>
						<Col>
							<h3>Lista utenti</h3>
							<ListUsers />
						</Col>
					</Row>
					<Row className='g-4'>
						<Col md={6}>
							<Counter />
						</Col>
						<Col md={6}>
							<OtherHooks />
						</Col>
					</Row>
				</Container>
			</div>
		</ThemeContext>
	);
}

export default App;
