import { use } from 'react';
import { ThemeContext } from '../modules/ThemeContext';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { Link, NavLink } from 'react-router';

const CustomNavbar = () => {
	// Legge tema e funzione di cambio dal Provider in Layout (equivale a useContext)
	const { actualTheme, changeTheme } = use(ThemeContext);

	return (
		<Navbar bg='dark' data-bs-theme='dark' expand='md'>
			<Container>
				<Navbar.Brand as={Link} to='/'>
					Gestione utenti
				</Navbar.Brand>

				{/* Fuori dal Collapse: sempre visibile.
				    Su mobile sta accanto all'hamburger, su desktop (order-md-last) dopo il menu */}
				<Button
					variant='outline-light'
					size='sm'
					className='ms-auto me-2 ms-md-3 me-md-0 order-md-last'
					onClick={changeTheme}
				>
					Tema {actualTheme === 'light' ? 'scuro' : 'chiaro'}
				</Button>

				<Navbar.Toggle aria-controls='main-nav' />
				<Navbar.Collapse id='main-nav'>
					<Nav className='ms-auto'>
						<Nav.Link as={NavLink} to='/' end>
							Home
						</Nav.Link>
						<Nav.Link as={NavLink} to='/users'>
							Lista utenti
						</Nav.Link>
						<Nav.Link as={NavLink} to='/addUser'>
							Aggiungi utente
						</Nav.Link>
					</Nav>
				</Navbar.Collapse>
			</Container>
		</Navbar>
	);
};

export default CustomNavbar;
