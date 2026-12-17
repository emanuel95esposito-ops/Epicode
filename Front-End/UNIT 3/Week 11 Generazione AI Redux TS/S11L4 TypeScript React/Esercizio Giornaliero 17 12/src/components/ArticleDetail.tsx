import { useEffect, useState } from 'react';
import {
	Alert,
	Badge,
	Button,
	Container,
	Image,
	Spinner,
} from 'react-bootstrap';
import { Link, useParams } from 'react-router';
import { getArticolo, HttpError } from '../api';
import type { News } from '../types/news';
import SaveButton from './SaveButton';

function ArticleDetail() {
	// il parametro arriva dall'URL come stringa, e puo' mancare
	const { id } = useParams();

	const [articolo, setArticolo] = useState<News | null>(null);
	const [caricamento, setCaricamento] = useState(true);
	const [errore, setErrore] = useState('');

	useEffect(() => {
		if (!id) return;

		// annullato: se il componente sparisce prima della risposta, non tocchiamo piu' lo stato
		let annullato = false;

		const carica = async () => {
			try {
				const dati = await getArticolo(id);
				if (!annullato) setArticolo(dati);
			} catch (err: unknown) {
				if (annullato) return;

				// solo HttpError porta con se' il codice: distingue "non esiste" da "rete caduta"
				if (err instanceof HttpError && err.status === 404) {
					setErrore('Articolo non trovato.');
					return;
				}

				const messaggio =
					err instanceof Error ? err.message : 'errore sconosciuto';
				setErrore(`Impossibile caricare l'articolo: ${messaggio}`);
			} finally {
				if (!annullato) setCaricamento(false);
			}
		};

		carica();

		return () => {
			annullato = true;
		};
	}, [id]);

	if (!id) {
		return (
			<Container className='my-5'>
				<Alert variant='danger'>Indirizzo senza identificativo.</Alert>
				<Link to='/' className='btn btn-secondary'>
					Torna all'elenco
				</Link>
			</Container>
		);
	}

	if (caricamento) {
		return (
			<Container className='my-5 text-center'>
				<Spinner animation='border' role='status' />
			</Container>
		);
	}

	if (errore) {
		return (
			<Container className='my-5'>
				<Alert variant='danger'>{errore}</Alert>
				<Link to='/' className='btn btn-secondary'>
					Torna all'elenco
				</Link>
			</Container>
		);
	}

	if (!articolo) return null;

	const data = new Date(articolo.published_at).toLocaleDateString('it-IT', {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
	});

	return (
		<Container className='my-4'>
			<Link to='/' className='btn btn-secondary mb-3'>
				← Torna all'elenco
			</Link>

			<h1>{articolo.title}</h1>

			<p className='text-muted'>
				{articolo.news_site} · {data}
				{articolo.authors.length > 0 && (
					<> · di {articolo.authors.map((autore) => autore.name).join(', ')}</>
				)}
			</p>

			<Image
				src={articolo.image_url}
				alt={articolo.title}
				fluid
				rounded
				className='mb-3'
			/>

			<p className='lead'>{articolo.summary}</p>

			{articolo.launches.length > 0 && (
				<p>
					<Badge bg='info'>Lanci collegati: {articolo.launches.length}</Badge>
				</p>
			)}

			{articolo.events.length > 0 && (
				<p>
					<Badge bg='warning' text='dark'>
						Eventi collegati: {articolo.events.length}
					</Badge>
				</p>
			)}

			<Button href={articolo.url} target='_blank' rel='noreferrer' className='me-2'>
				Leggi l'articolo originale
			</Button>

			<SaveButton articolo={articolo} />
		</Container>
	);
}

export default ArticleDetail;
