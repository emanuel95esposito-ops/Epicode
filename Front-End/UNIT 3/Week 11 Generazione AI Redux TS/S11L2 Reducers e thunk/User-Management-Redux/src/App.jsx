import './App.css';
import { Routes, Route } from 'react-router';

import Home from './components/Home';
import Layout from './components/Layout';
import UsersList from './components/UsersList';
import UserDetails from './components/UserDetails';
import AddUser from './components/AddUser';
import EditUser from './components/EditUser';
import NotFound from './components/NotFound';

// APP non deve più passare dati e funzioni come props, ogni component leggerà quello che gli serve dallo store

function App() {
	return (
		<Routes>
			<Route path='/' element={<Layout />}>
				<Route index element={<Home />} />
				<Route path='users' element={<UsersList />} />
				<Route path='users/:userId' element={<UserDetails />} />
				<Route path='users/:userId/edit' element={<EditUser />} />
				<Route path='addUser' element={<AddUser />} />
				<Route path='*' element={<NotFound />} />
			</Route>
		</Routes>
	);
}

export default App;
