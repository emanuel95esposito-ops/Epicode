import { Container, Nav, Navbar } from 'react-bootstrap';
import { Link } from 'react-router';
import { useSelector } from 'react-redux';

const CustomNavbar = () => {
	// useSelector: legge dallo store la sola fetta che serve, il numero dei preferiti
	const numeroPreferiti = useSelector(
		(state) => state.favourites.content.length,
	);

	return (
		<Navbar expand='lg' bg='dark' data-bs-theme='dark'>
			<Container>
				<Navbar.Brand as={Link} to='/'>
					Remote Jobs
				</Navbar.Brand>
				<Navbar.Toggle aria-controls='navbar-principale' />
				<Navbar.Collapse
					id='navbar-principale'
					className='justify-content-end'
				>
					<Nav>
						<Nav.Link as={Link} to='/'>
							Cerca
						</Nav.Link>
						<Nav.Link as={Link} to='/favourites'>
							Preferiti ({numeroPreferiti})
						</Nav.Link>
					</Nav>
				</Navbar.Collapse>
			</Container>
		</Navbar>
	);
};

export default CustomNavbar;
