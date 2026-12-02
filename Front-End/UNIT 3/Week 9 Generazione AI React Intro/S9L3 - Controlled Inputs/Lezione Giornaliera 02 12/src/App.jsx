import { Container } from 'react-bootstrap';
import './App.css';
import Footer from './components/fixedComponents/Footer';
import Navigation from './components/fixedComponents/navigation';
import Welcome from './components/fixedComponents/welcome';
import MenuShow from './components/MenuShow';
import MenuSearch from './components/MenuSearch';
import BookingForm from './components/BookingForm';

function App() {
	return (
		<>
			<Navigation />
			<Welcome />
			<Container as='main'>
				<MenuShow />
				<MenuSearch />
				<hr />
				<BookingForm />
			</Container>
			<Footer />
		</>
	);
}

export default App;
