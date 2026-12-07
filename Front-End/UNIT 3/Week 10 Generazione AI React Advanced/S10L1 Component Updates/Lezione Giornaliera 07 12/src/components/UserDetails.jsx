import { Component } from 'react';
import UserAlbums from './UserAlbums';

/* Questo component è il sibling di UsersList: non parla direttamente con lui, ma atttraverso il padre: riceve User gi`' filtrato dal padre e lo renderizza. App è l'antenato comune più prossimo di entrambi */

class UserDetails extends Component {
	render() {
		const { user } = this.props;

		if (!user) {
			return (
				<div className='detail-panel'>
					<p className='placeholder'>
						Seleziona un utente dalla lista
					</p>
				</div>
			);
		}

		return (
			<div className='detail-panel'>
				<h3>{user.name}</h3>
				<p className='detail-email'>{user.email}</p>
				<p className='detail-company'>
					{user.company.name} - {user.address.city}
				</p>

				{/* Chiamata al component FIGLIO passando come prop lo stesso userId ricevuto dal padre App con l'oggetto user */}
				<UserAlbums userId={user.id} />
			</div>
		);
	}
}

export default UserDetails;
