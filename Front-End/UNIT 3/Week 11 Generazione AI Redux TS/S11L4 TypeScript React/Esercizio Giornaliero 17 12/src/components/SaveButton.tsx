import { Button } from 'react-bootstrap';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { aggiungi, rimuovi } from '../redux/savedSlice';
import type { News } from '../types/news';
import { FaBookmark, FaRegBookmark } from 'react-icons/fa6';

// Le props di un componente si descrivono con un'interfaccia: size e' opzionale
interface SaveButtonProps {
	articolo: News;
	size?: 'sm' | 'lg';
}

function SaveButton({ articolo, size }: SaveButtonProps) {
	const dispatch = useAppDispatch();
	const salvato = useAppSelector((state) =>
		state.saved.elenco.some((preferito) => preferito.id === articolo.id),
	);

	const premuto = () => {
		if (salvato) {
			dispatch(rimuovi(articolo.id));
			return;
		}

		// nei preferiti finiscono solo i tre campi di SavedNews, non l'articolo intero
		dispatch(
			aggiungi({
				id: articolo.id,
				title: articolo.title,
				news_site: articolo.news_site,
			}),
		);
	};

	return (
		<Button
			variant={salvato ? 'warning' : 'secondary'}
			size={size}
			onClick={premuto}
			className='d-flex align-items-center gap-1'
			title={salvato ? 'Rimuovi dai preferiti' : 'Aggiungi ai preferiti'}
		>
			{salvato ? <FaBookmark /> : <FaRegBookmark />}
			{salvato ? 'Salvato' : 'Salva'}
		</Button>
	);
}

export default SaveButton;
