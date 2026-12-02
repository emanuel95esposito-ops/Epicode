import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

function Navigation() {
	return (
		<Navbar bg='dark' data-bs-theme='dark' expand='lg'>
			<Container>
				<Navbar.Brand href='#home'>Ristorante</Navbar.Brand>
				<Navbar.Toggle aria-controls='basic-navbar-nav' />
				<Navbar.Collapse id='basic-navbar-nav'>
					<Nav className='ms-auto'>
						<Nav.Link href='#home'>Home</Nav.Link>
						<Nav.Link href='#menu'>Menu</Nav.Link>
						<Nav.Link href='#booking'>Prenotazioni</Nav.Link>
					</Nav>
				</Navbar.Collapse>
			</Container>
		</Navbar>
	);
}

export default Navigation;
