import { Component } from 'react';

/* UsersList non avrà un proprio stato: riceve users (e ricever`a un id utente) dal padre (App) e al click chiamerà una funzione del padre per indicare l'id dell'utente cliccato e passarlo al fratello UserDetails */

class UsersList extends Component {
	render() {
		const { users, selectedUserId, onSelect } = this.props;

		if (users.length === 0) {
			return <p className='placeholder'>Caricamento utenti...</p>;
		}

		return (
			<ul className='user-list'>
				{users.map((user) => (
					<li
						key={user.id}
						className={user.id === selectedUserId ? 'selected' : ''}
						onClick={() => onSelect(user.id)}
					>
						{user.name}
						<small>{user.email}</small>
					</li>
				))}
			</ul>
		);
	}
}

export default UsersList;
