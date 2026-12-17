import { Container, Nav, Navbar, Badge } from 'react-bootstrap';
import { Link, NavLink } from 'react-router';
import { useAppSelector } from '../../redux/hooks';

const MyNavbar = () => {

    const cartCount = useAppSelector((state) => state.cart.content.length);

	return (
		<Navbar expand='lg' className='bg-body-tertiary'>
			<Container fluid>
				<Navbar.Brand as={Link} to='/'>
					<img src='/img/logo.png' id='logo' alt='Logo' />{' '}
					React-TypeScript
				</Navbar.Brand>
				<Navbar.Toggle aria-controls='basic-navbar-nav' />
				<Navbar.Collapse id='basic-navbar-nav'>
					<Nav className='ms-auto'>
						<Nav.Link as={NavLink} to='/' end>
							Home
						</Nav.Link>
						<Nav.Link as={NavLink} to='/class'>
							Class Component
						</Nav.Link>
						<Nav.Link as={NavLink} to='/form'>
							Form
						</Nav.Link>
						<Nav.Link as={NavLink} to='/fetch'>
							Fetch
						</Nav.Link>
						<Nav.Link as={NavLink} to='/cart'>
							Carrello <Badge bg='primary'>{cartCount}</Badge>
						</Nav.Link>
					</Nav>
				</Navbar.Collapse>
			</Container>
		</Navbar>
	);
};

export default MyNavbar;
