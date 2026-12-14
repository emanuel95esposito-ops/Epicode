import { Button } from 'react-bootstrap';
import { useNavigate } from 'react-router';
import { FaShoppingCart } from 'react-icons/fa';
import { useSelector } from 'react-redux';

const CartIndicator = () => {
	const navigate = useNavigate();
	// Si legge solo numero: il componente si aggiorna quando cambia questo valore
	const cartLength = useSelector((state) => state.cart.content.length);

	return (
		<div className='d-flex justify-content-end'>
			<Button
				onClick={() => navigate('/cart')}
				className='d-flex align-items-center'
			>
				<h4>Carrello </h4>
				<FaShoppingCart />
				<span className='ms-2'>{cartLength}</span>
			</Button>
		</div>
	);
};

export default CartIndicator;
