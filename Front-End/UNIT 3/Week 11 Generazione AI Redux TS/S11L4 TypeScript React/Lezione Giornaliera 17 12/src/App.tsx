import './App.css';
import { Routes, Route } from 'react-router';
import { Container } from 'react-bootstrap';
import MyNavbar from './components/common/MyNavbar';
import FuncComponent from './components/FuncComponent';
import ClassComponent from './components/ClassComponent';
import FormComponent from './components/FormComponent';
import FetchComponent from './components/FetchComponent';
import BookDetails from './components/BookDetails';
import Cart from './components/Cart';

const App = () => (
	<>
		<MyNavbar />
		<Container className='py-3'>
			<Routes>
				<Route
					path='/'
					element={
						<>
							<FuncComponent
								subTitle='Sono una prop'
								btnLabel='CLICCA QUI'
							/>
							<FuncComponent subTitle='Sonno la stessa prop' />
						</>
					}
				/>
				<Route
					path='/class'
					element={
						<>
							<ClassComponent
								subTitle='Sono una prop del class component'
								btnLabel='CLICCA QUI'
							/>
							<ClassComponent subTitle='Sono la stessa prop' />
						</>
					}
				/>
				<Route path='/form' element={<FormComponent />} />
				<Route path='/fetch' element={<FetchComponent />} />
				<Route path='/fetch/:bookId' element={<BookDetails />} />
				<Route path='/cart' element={<Cart />} />
			</Routes>
		</Container>
	</>
);

export default App;
