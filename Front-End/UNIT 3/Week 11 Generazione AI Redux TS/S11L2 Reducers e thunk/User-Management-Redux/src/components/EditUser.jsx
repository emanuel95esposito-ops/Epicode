import { Container } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router';
import { useUpdateUserMutation } from '../modules/usersApi';
import { useUsers } from '../modules/useUsers';
import FetchError from './common/FetchError';
import FetchSpinner from './common/FetchSpinner';
import UserNotFound from './common/UserNotFound';
import UserForm from './UserForm';

const EditUser = () => {
	const { userId } = useParams();
	const navigate = useNavigate();
	const { users, isLoading, isError } = useUsers();
	const [updateUser, { isLoading: isSaving, isError: isSaveError }] =
		useUpdateUserMutation();

	if (isLoading) {
		return (
			<Container>
				<FetchSpinner />
			</Container>
		);
	}

	if (isError) {
		return (
			<Container>
				<FetchError error={isError} />
			</Container>
		);
	}

	const user = users.find((user) => String(user.id) === userId);

	const formFields = {
		name: user.name,
		username: user.username,
		email: user.email,
		phone: user.phone,
		website: user.website,
	};

	const handleSubmit = async (formData) => {
		const result = await updateUser({ id: user.id, changes: formData });
		if (!result.error) navigate('/users');
	};

	return (
		<UserForm
			title={`Modifica ${user.name}`}
			submitLabel='Salva modifiche'
			initialData={formFields}
			onSubmit={handleSubmit}
			isSaving={isSaving}
			isError={isSaveError}
		/>
	);
};

export default EditUser;
