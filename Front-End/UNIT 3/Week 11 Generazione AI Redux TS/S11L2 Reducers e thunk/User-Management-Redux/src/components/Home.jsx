import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { useNavigate } from 'react-router';
import { useUsers } from '../modules/useUsers';

const features = [
	{
		icon: '📋',
		title: 'Elenco utenti',
		text: 'Visualizza tutti gli utenti registrati',
		path: '/users',
	},
	{
		icon: '🔎',
		title: 'Cerca un utente',
		text: 'Filtra la lista per nome',
		path: '/users?q=',
	},
	{
		icon: '➕',
		title: 'Aggiungi utente',
		text: 'Compila i dettagli per aggiungere un nuovo utente',
		path: '/addUser',
	},
];

const Home = ({ userCount }) => {
	const navigate = useNavigate();
	const { users } = useUsers();

	return (
		<Container>
			<div className='text-center mb-3'>
				<h1>App gestione utenti</h1>
				<p>
					Utenti attualmente registrati:{' '}
					<strong>{users.length}</strong>
				</p>
			</div>
			<Row className='g-3'>
				{features.map((feature) => (
					<Col md={4} key={feature.title}>
						<Card className='h-100 text-center shadow-sm'>
							<Card.Body>
								<p className='display-6'>{feature.icon}</p>
								<Card.Title>{feature.title}</Card.Title>
								<Card.Text>{feature.text}</Card.Text>
								<Button
									variant='primary'
									onClick={() => navigate(feature.path)}
								>
									Vai
								</Button>
							</Card.Body>
						</Card>
					</Col>
				))}
			</Row>
		</Container>
	);
};

export default Home;
