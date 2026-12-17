import { useEffect, useState } from 'react';
import {
	Alert,
	Button,
	Card,
	Col,
	Container,
	Form,
	Row,
	Spinner,
} from 'react-bootstrap';
import { Link } from 'react-router';
import { getArticoli, getInfo } from '../api';
import type { News, Ordinamento } from '../types/news';
import SaveButton from './SaveButton';

const INIZIALI = 12;
const PASSO = 6;

function ArticlesList() {
	// useState e' generico: senza <News[]> dedurrebbe never[] dall'array vuoto
	const [articoli, setArticoli] = useState<News[]>([]);
	const [totale, setTotale] = useState(0);
	const [caricamento, setCaricamento] = useState(true);
	const [errore, setErrore] = useState('');
	const [query, setQuery] = useState('');
	const [limite, setLimite] = useState(INIZIALI);
	const [testate, setTestate] = useState<string[]>([]);
	const [testata, setTestata] = useState('');
	const [ordinamento, setOrdinamento] = useState<Ordinamento>('-published_at');

	// le testate si chiedono una volta sola: non dipendono dai filtri
	useEffect(() => {
		getInfo()
			.then((info) => setTestate(info.news_sites))
			.catch(() => setTestate([]));
	}, []);

	useEffect(() => {
		// annullato: se arriva prima la risposta di una richiesta vecchia, la ignoriamo
		let annullato = false;

		// debounce: si parte 400 ms dopo l'ultimo tasto, non a ogni carattere
		const attesa = setTimeout(() => {
			setCaricamento(true);
			setErrore('');

			getArticoli({
				limit: limite,
				search: query,
				newsSite: testata,
				ordering: ordinamento,
			})
				.then((risposta) => {
					if (annullato) return;

					setArticoli(risposta.results);
					setTotale(risposta.count);
				})
				.catch((err: unknown) => {
					if (annullato) return;

					const messaggio =
						err instanceof Error ? err.message : 'errore sconosciuto';
					setErrore(`Impossibile caricare le notizie: ${messaggio}`);
				})
				.finally(() => {
					if (!annullato) setCaricamento(false);
				});
		}, 400);

		return () => {
			annullato = true;
			clearTimeout(attesa);
		};
	}, [query, limite, testata, ordinamento]);

	// cambiando un filtro si riparte dai primi articoli, non da quelli gia' caricati
	const cambiaQuery = (valore: string) => {
		setQuery(valore);
		setLimite(INIZIALI);
	};

	const cambiaTestata = (valore: string) => {
		setTestata(valore);
		setLimite(INIZIALI);
	};

	const cambiaOrdinamento = (valore: Ordinamento) => {
		setOrdinamento(valore);
		setLimite(INIZIALI);
	};

	const mancanoAltri = articoli.length < totale;

	return (
		<Container className='my-4'>
			<h1 className='mb-4'>
				{query ? `Risultati per “${query}”` : 'Ultime notizie'}
			</h1>

			<Row className='mb-3 g-2'>
				<Col xs={12} lg={5}>
					<Form.Control
						type='search'
						placeholder='Cerca una notizia…'
						value={query}
						onChange={(e) => cambiaQuery(e.target.value)}
					/>
				</Col>

				<Col xs={12} sm={6} lg={4}>
					<Form.Select
						value={testata}
						onChange={(e) => cambiaTestata(e.target.value)}
						aria-label='Filtra per testata'
					>
						<option value=''>Tutte le testate</option>
						{testate.map((nome) => (
							<option key={nome} value={nome}>
								{nome}
							</option>
						))}
					</Form.Select>
				</Col>

				<Col xs={12} sm={6} lg={3}>
					<Form.Select
						value={ordinamento}
						onChange={(e) => cambiaOrdinamento(e.target.value as Ordinamento)}
						aria-label='Ordina i risultati'
					>
						<option value='-published_at'>Più recenti</option>
						<option value='published_at'>Più vecchi</option>
						<option value='-updated_at'>Aggiornati di recente</option>
						<option value='updated_at'>Aggiornati meno di recente</option>
					</Form.Select>
				</Col>
			</Row>

			<p className='text-muted small'>
				Visualizzati {articoli.length} di {totale} articoli
			</p>

			{errore && <Alert variant='danger'>{errore}</Alert>}

			{caricamento && articoli.length === 0 && (
				<div className='my-5 text-center'>
					<Spinner animation='border' role='status' />
				</div>
			)}

			{!caricamento && !errore && articoli.length === 0 && (
				<Alert variant='info'>Nessun articolo trovato.</Alert>
			)}

			<Row xs={1} md={2} lg={3} className='g-4'>
				{articoli.map((articolo) => (
					<Col key={articolo.id}>
						<Card className='h-100'>
							<Card.Img
								variant='top'
								src={articolo.image_url}
								alt={articolo.title}
								style={{ height: 180, objectFit: 'cover' }}
							/>
							<Card.Body className='d-flex flex-column'>
								<Card.Title>{articolo.title}</Card.Title>
								<Card.Subtitle className='mb-2 text-muted'>
									{articolo.news_site}
								</Card.Subtitle>
								<Card.Text>
									{articolo.summary.length > 120
										? `${articolo.summary.slice(0, 120)}…`
										: articolo.summary}
								</Card.Text>
								<div className='d-flex gap-2 mt-auto'>
									<Link
										to={`/articoli/${articolo.id}`}
										className='btn btn-primary btn-sm'
									>
										Leggi
									</Link>
									<SaveButton articolo={articolo} size='sm' />
								</div>
							</Card.Body>
						</Card>
					</Col>
				))}
			</Row>

			{mancanoAltri && (
				<div className='my-4 text-center'>
					<Button
						variant='primary'
						disabled={caricamento}
						onClick={() => setLimite((precedente) => precedente + PASSO)}
					>
						{caricamento ? 'Caricamento…' : 'Carica altri articoli'}
					</Button>
				</div>
			)}
		</Container>
	);
}

export default ArticlesList;