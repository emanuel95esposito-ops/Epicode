import './App.css';
import { Container } from 'react-bootstrap';
import Counter from './components/Counter';
import UsersList from './components/UsersList';

const App = () => {
	return <Container className='py-3'>
			<h1 className='text-center'>
				Testing in React con Vitest e react-testing-library
			</h1>
			<Counter />
			<hr />
			<UsersList />
		</Container>
	;
};

export default App;
