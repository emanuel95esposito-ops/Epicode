import { Button } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { FaRegStar, FaStar } from 'react-icons/fa';
import { addFavourite, removeFavourite } from '../redux/favouritesSlice';

const FavouriteButton = ({ job }) => {
	// useDispatch: da' accesso a dispatch() per spedire le action
	const dispatch = useDispatch();
	const isPreferita = useSelector((state) =>
		state.favourites.content.some((offerta) => offerta._id === job._id),
	);

	const handleClick = () => {
		if (isPreferita) dispatch(removeFavourite(job._id));
		else dispatch(addFavourite(job));
	};

	return (
		<Button
			variant='link'
			className='stella p-0 text-warning text-decoration-none'
			onClick={handleClick}
			aria-label={
				isPreferita ? 'Rimuovi dai preferiti' : 'Aggiungi ai preferiti'
			}
			aria-pressed={isPreferita}
		>
			{isPreferita ? <FaStar /> : <FaRegStar />}
		</Button>
	);
};

export default FavouriteButton;
