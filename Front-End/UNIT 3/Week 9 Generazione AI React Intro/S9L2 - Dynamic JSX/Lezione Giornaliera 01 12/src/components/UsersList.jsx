import { ListGroup } from 'react-bootstrap';

const users = [
	{
		id: 1,
		userName: 'Mario Rossi',
		userEmail: 'mario@rossi.com',
	},
	{
		id: 2,
		userName: 'Giovanna Bianchi',
		userEmail: 'giovanna@bianchi.it',
	},
	{
		id: 3,
		userName: 'Maria Verdi',
		userEmail: 'maria@verdi.net',
	},
];

const UsersList = () => {
	return (
		<ListGroup>
			{users.map((user) => (
				<ListGroup.Item key={user.id}>
					<strong>{user.userName}</strong> - {user.userEmail}
				</ListGroup.Item>
			))}
		</ListGroup>
	);
};

export default UsersList;
