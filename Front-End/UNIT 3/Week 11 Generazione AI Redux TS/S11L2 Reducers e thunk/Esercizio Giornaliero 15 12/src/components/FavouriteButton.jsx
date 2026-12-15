import { Button } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { FaRegStar, FaStar } from 'react-icons/fa';
import { addFavourite, removeFavourite } from '../redux/favouritesSlice';

const FavouriteButton = ({ companyName }) => {
	// useDispatch: da' accesso a dispatch() per spedire le action
	const dispatch = useDispatch();
	const isPreferita = useSelector((state) =>
		state.favourites.list.includes(companyName),
	);

	const handleClick = () => {
		if (isPreferita) dispatch(removeFavourite(companyName));
		else dispatch(addFavourite(companyName));
	};

	return (
		<Button
			variant='link'
			className='stella p-0 text-warning text-decoration-none'
			onClick={handleClick}
			aria-label={
				isPreferita
					? `Togli ${companyName} dai preferiti`
					: `Aggiungi ${companyName} ai preferiti`
			}
			aria-pressed={isPreferita}
		>
			{isPreferita ? <FaStar /> : <FaRegStar />}
		</Button>
	);
};

export default FavouriteButton;
