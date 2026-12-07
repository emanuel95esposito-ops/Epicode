/* App è antenato comune di due compoent, e ne dovrà gestire gli state lifting: non sappiamo ancora usare i functional component, quindi App deve ddiventare un class component */

import { Component } from 'react';
import './App.css';
import UsersList from './components/UsersList';
import UserDetails from './components/UserDetails';
import LoopDemo from './components/LoopDemo';

const API_URL = 'https://jsonplaceholder.typicode.com/';

class App extends Component {
	/* Stati comuni ai component lista e dettagli */
	state = {
		users: [],
		selectedUserId: null,
		fetchError: null,
	};

	async componentDidMount() {
		try {
			const response = await fetch(`${API_URL}users`);
			if (!response.ok) throw new Error(`Errore fetch: ${response.text}`);
			const data = await response.json();
			this.setState({ users: data });
		} catch (err) {
			this.setState({ fetchError: err.message });
			console.log(this.state.fetchError);
		}
	}

	handleSelectUser = (userId) => {
		this.setState({ selectedUserId: userId });
	};

	render() {
		const { users, selectedUserId, fetchError } = this.state;
		const selectedUser = users.find((u) => u.id === selectedUserId) || null;

		return (
			<div className='wrap'>
				<h1>State Elevation</h1>
				<h2>Elevazione stato e conddivisione tra sibling</h2>
				<p className='subtitle'>
					<code>selectedUserId</code> viene passato come prop a
					UsersList, che chiamando <code>onSelect</code> lo fa salire
					perché App possa passarlo come prop a{' '}
					<code>UserDetails</code>.
				</p>
				{fetchError && (
					<p className='status-danger'>
						Errore nel caricamento degli utenti: {fetchError}
					</p>
				)}
				<div className='split'>
					<div className='col'>
						<UsersList
							users={users}
							selectedUserId={selectedUserId}
							onSelect={this.handleSelectUser}
						/>
					</div>
					<div className='col'>
						<UserDetails user={selectedUser} />
					</div>
				</div>

				<hr />
				{/* Components con componentDidUpdate corretto (a sinistra) e sbagliato (a destra) */}
				<div>
					<h2>
						Esempio prevProps (a sinistra) e loop infinito (a
						destra)
					</h2>
					<p className='subtitle'>
						Stesso <code>title</code> passato a entrambi i
						components, uno confronta <code>prevProps</code>,
						l'altro no
					</p>
					<LoopDemo />
				</div>
			</div>
		);
	}
}

export default App;
