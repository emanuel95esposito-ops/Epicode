import { Badge, Button, Container, Nav, Navbar } from 'react-bootstrap';
import { Link, NavLink } from 'react-router';
import { FaMoon, FaSun } from 'react-icons/fa6';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { inverti } from '../../redux/temaSlice';

function CustomNavbar() {
	// state e' gia' tipizzato: l'hook sa com'e' fatto lo store
	const quantiPreferiti = useAppSelector((state) => state.saved.elenco.length);
	const tema = useAppSelector((state) => state.tema.attuale);
	const dispatch = useAppDispatch();

	return (
		<Navbar
			bg='dark'
			data-bs-theme='dark'
			sticky='top'
			expand='sm'
			className='mb-4 border-bottom'
		>
			<Container>
				<Navbar.Brand as={Link} to='/'>
					Spaceflight News
				</Navbar.Brand>

				<Navbar.Toggle aria-controls='menu-principale' />

				<Navbar.Collapse id='menu-principale'>
					<Nav className='ms-auto'>
						<Nav.Link as={NavLink} to='/' end>
							Home
						</Nav.Link>
						<Nav.Link as={NavLink} to='/preferiti'>
							Preferiti <Badge bg='secondary'>{quantiPreferiti}</Badge>
						</Nav.Link>
						<Button
							variant='secondary'
							size='sm'
							className='ms-2 align-self-center'
							onClick={() => dispatch(inverti())}
							aria-label='Inverti il tema'
						>
							{tema === 'dark' ? <FaSun /> : <FaMoon />}
						</Button>
					</Nav>
				</Navbar.Collapse>
			</Container>
		</Navbar>
	);
}

export default CustomNavbar;
