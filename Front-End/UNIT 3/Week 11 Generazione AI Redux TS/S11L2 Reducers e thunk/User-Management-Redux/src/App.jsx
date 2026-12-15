import './App.css';
import { Routes, Route } from 'react-router';
import { FETCH_URL } from './modules/api';
import { useFetch } from './modules/useFetch';

import Home from './components/Home';
import Layout from './components/Layout';
import UsersList from './components/UsersList';
import UserDetails from './components/UserDetails';
import UserForm from './components/UserForm';
import NotFound from './components/NotFound';

function App() {
	const {
		data: users,
		isLoading,
		fetchError,
		deleteUser,
		addUser,
	} = useFetch(FETCH_URL);

	return (
		<Routes>
			<Route path='/' element={<Layout />}>
				<Route index element={<Home userCount={users.length} />} />
				<Route
					path='users'
					element={
						<UsersList
							users={users}
							isLoading={isLoading}
							fetchError={fetchError}
							onDelete={deleteUser}
						/>
					}
				/>
				<Route
					path='users/:userId'
					element={
						<UserDetails users={users} onDelete={deleteUser} />
					}
				/>
				<Route
					path='addUser'
					element={<UserForm onAddUser={addUser} />}
				/>
				<Route path='*' element={<NotFound />} />
			</Route>
		</Routes>
	);
}

export default App;
