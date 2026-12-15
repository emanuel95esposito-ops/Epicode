import { useSelector } from 'react-redux';
import { useGetUsersQuery } from './usersApi';

// custom hook che unisce le due fonti di dati (RTK e thunk). Le modifiche effettuate sono conservate nello slice; con un'API vera basterebbe useGetUsersQuery perché sarebbe l'API a rimandare la base dati modificata

export const useUsers = () => {
	const { data: serverUsers = [], isLoading, error } = useGetUsersQuery();
	const { added, updated, deleted } = useSelector((state) => state.users);

	const users = [...serverUsers, ...added]
		.filter((user) => !deleted.includes(user.id))
		.map((user) => ({ ...user, ...updated[user.id] }));

	return { users, isLoading, error };
};
