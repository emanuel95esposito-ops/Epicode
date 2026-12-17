import { useNavigate } from 'react-router';
import { useAddUserMutation } from '../modules/usersApi';
import UserForm from './UserForm';

const emptyUser = {
	name: '',
	username: '',
	email: '',
	phone: '',
	website: '',
};

const AddUser = () => {
	const navigate = useNavigate();

	// l'hook di una mutation restituisce un array
	const [addUser, { isLoading, isError }] = useAddUserMutation();

	const handleSubmit = async (formData) => {
		const result = await addUser(formData);
		if (!result.error) navigate('/users');
	};

	return (
		<UserForm
			title='Aggiungi un nuovo utente'
			submitLabel='Aggiungi'
			initialData={emptyUser}
			onSubmit={handleSubmit}
			isSaving={isLoading}
			isError={isError}
		/>
	);
};

export default AddUser;
