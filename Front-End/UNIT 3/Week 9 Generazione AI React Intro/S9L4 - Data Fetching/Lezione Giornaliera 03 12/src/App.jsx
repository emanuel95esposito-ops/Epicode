import { Container } from 'react-bootstrap';
import './App.css';
import Footer from './components/fixedComponents/Footer';
import Navigation from './components/fixedComponents/navigation';
import Welcome from './components/fixedComponents/welcome';
import MenuShow from './components/MenuShow';
import MenuSearch from './components/MenuSearch';
import BookingForm from './components/BookingForm';
import BookingList from './components/BookingList';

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
				<hr />
				<BookingList />
			</Container>
			<Footer />
		</>
	);
}

export default App;
