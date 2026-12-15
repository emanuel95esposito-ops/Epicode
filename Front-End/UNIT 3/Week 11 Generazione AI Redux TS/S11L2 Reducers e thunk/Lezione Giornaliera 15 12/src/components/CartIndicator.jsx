import { useState } from 'react';
import { Form, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router';
import { FaShoppingCart } from 'react-icons/fa';
import { useSelector, useDispatch } from 'react-redux';
import { setUsername, logout } from '../redux/userSlice';

const CartIndicator = () => {
	const navigate = useNavigate();
	const dispatch = useDispatch();
	const [value, setValue] = useState('');
	const cartLength = useSelector((state) => state.cart.content.length);
	const name = useSelector((state) => state.user.name);

	if (name) {
		return (
			<div className='d-flex justify-content-end align-items-center gap-2'>
				<span>Benvenuto, {name}</span>
				<Button
					onClick={() => navigate('/cart')}
					className='d-flex align-items-center'
				>
					<FaShoppingCart />
					<span className='ms-2'>{cartLength}</span>
				</Button>
				<Button
					variant='outline-secondary'
					size='sm'
					onClick={() => dispatch(logout())}
				>
					Esci
				</Button>
			</div>
		);
	}

	return (
		<Form
			className='d-flex gap-2'
			onSubmit={(e) => {
				e.preventDefault();
				if (!value.trim()) return;
				dispatch(setUsername(value.trim()));
				setValue('');
			}}
		>
			<Form.Control
				type='text'
				placeholder='Inserisci il nome utente'
				aria-label='Inserisci il nome utente'
				value={value}
				onChange={(e) => setValue(e.target.value)}
				required
			/>
			<Button variant='primary' type='submit'>
				VAI
			</Button>
		</Form>
	);
};

export default CartIndicator;
