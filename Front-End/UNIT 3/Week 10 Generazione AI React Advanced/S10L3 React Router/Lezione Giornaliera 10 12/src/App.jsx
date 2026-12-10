import './App.css';
import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router';
import FetchError from './components/common/FetchError';
import FetchSpinner from './components/common/FetchSpinner';

import Home from './components/Home';
import Layout from './components/Layout';
import UsersList from './components/UsersList';
import UserDetails from './components/UserDetails';
import UserForm from './components/UserForm';
import NotFound from './components/NotFound';

function App() {
	const FETCH_URL = 'https://jsonplaceholder.typicode.com/users';

	const [users, setUsers] = useState([]);
	const [isLoading, setIsLoading] = useState(false);
	const [fetchError, setFetchError] = useState(null);

	useEffect(() => {
		const controller = new AbortController();

		const loadData = async () => {
			setIsLoading(true);
			setFetchError(null);

			try {
				const response = await fetch(FETCH_URL, {
					signal: controller.signal,
				});
				if (!response.ok)
					throw new Error(
						`Errore fetch ${response.status}: ${response.text}`,
					);
				setUsers(await response.json());
			} catch (err) {
				if (err.name !== 'AbortError') setFetchError(err.message);
			} finally {
				if (!controller.signal.aborted) setIsLoading(false);
			}
		};
		loadData();
		return () => controller.abort;
	}, []);

	const deleteUser = async (userId) => {
		try {
			const response = await fetch(`${FETCH_URL}/${userId}`, {
				method: 'DELETE',
			});
			if (!response.ok)
				throw new Error(
					`Errore nella cancellazione: ${response.status}, ${response.text}`,
				);
			setUsers((prev) => prev.filter((user) => user.id !== userId));
		} catch (err) {
			setFetchError(err.message);
		}
	};

	const addUser = (newUser) => {
		setUsers((prev) => [...prev, { ...newUser, id: crypto.randomUUID() }]);
	};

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
