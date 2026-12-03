import { Container, Nav, Navbar } from 'react-bootstrap';

const Navigation = () => {
	return (
		<Navbar expand='lg' className='bg-dark' data-bs-theme='dark'>
			<Container>
				<Navbar.Brand href='#home'>EpiBooks</Navbar.Brand>
				<Navbar.Toggle aria-controls='basic-navbar-nav' />
				<Navbar.Collapse id='basic-navbar-nav'>
					<Nav className='me-auto'>
						<Nav.Link href='#home'>Home</Nav.Link>
						<Nav.Link href='#about'>Chi siamo</Nav.Link>
						<Nav.Link href='#catalogo'>Catalogo</Nav.Link>
					</Nav>
				</Navbar.Collapse>
			</Container>
		</Navbar>
	);
};

export default Navigation;
