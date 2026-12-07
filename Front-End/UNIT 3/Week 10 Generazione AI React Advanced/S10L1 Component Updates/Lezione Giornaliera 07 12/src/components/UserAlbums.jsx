/* Questo component sarà FIGLIO di UserDetails, riceverà dal padre come prop lo userId ed eseguirà una fetch aggiornandosi OGNI VOLTA che si farà click su un utente in UsersList */

import { Component } from 'react';

const API_URL = 'https://jsonplaceholder.typicode.com/';

class UserAlbums extends Component {
	/* Questo component gestisce un proprio stato per utilizzare la fetch che farà in proprio, con componentDidMount, e sarà renderizzato con componentDidUpdate ogni volta che in UsersList si farà click su un utente DIVERSO (se si fa click sullo stesso utente visualizzato componentDidUpdate non verrà eseguito) */
	state = {
		albums: [],
		isLoading: true,
	};

	async fetchAlbums(userId) {
		try {
			this.setState({ isLoading: true });
			const response = await fetch(`${API_URL}albums?userId=${userId}`);
			if (!response.ok) throw new Error(`Errore fetch: ${response.text}`);
			const data = await response.json();
			this.setState({ albums: data });
		} catch (err) {
			console.log(err.message);
		} finally {
			this.setState({ isLoading: false });
		}
	}

	componentDidMount() {
		this.fetchAlbums(this.props.userId);
	}

	componentDidUpdate(prevProps) {
		if (prevProps.userId !== this.props.userId) {
			this.fetchAlbums(this.props.userId);
		}
	}

	render() {
		const { albums, isLoading } = this.state;

		return (
			<div className='albums-box'>
				<strong>Album utente</strong>
				{isLoading ? (
					<p className='placeholder'>Caricamento album...</p>
				) : (
					<ul>
						{albums.map((album) => (
							<li key={album.id}>{album.title}</li>
						))}
					</ul>
				)}
			</div>
		);
	}
}

export default UserAlbums;
