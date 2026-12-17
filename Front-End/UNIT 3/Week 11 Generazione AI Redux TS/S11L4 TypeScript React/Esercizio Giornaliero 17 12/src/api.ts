import type {
	ApiInfo,
	ArticlesResponse,
	News,
	Ordinamento,
} from './types/news';

const BASE_URL = 'https://api.spaceflightnewsapi.net/v4';

// Error non ha un campo status: per portarsi dietro il codice HTTP serve una classe propria
export class HttpError extends Error {
	status: number;

	constructor(status: number) {
		super(`HTTP ${status}`);
		this.status = status;
	}
}

// Generic: chi chiama dichiara che forma ha la risposta, e la riceve gia' tipizzata
async function getJSON<T>(url: string): Promise<T> {
	const risposta = await fetch(url);

	if (!risposta.ok) {
		throw new HttpError(risposta.status);
	}

	return risposta.json() as Promise<T>;
}

// I filtri sono tutti facoltativi: si passa solo quello che serve
export interface FiltriArticoli {
	limit?: number;
	search?: string;
	newsSite?: string;
	ordering?: Ordinamento;
}

// L'elenco arriva impaginato: i dati stanno dentro results
export function getArticoli(
	filtri: FiltriArticoli = {},
): Promise<ArticlesResponse> {
	const {
		limit = 12,
		search = '',
		newsSite = '',
		ordering = '-published_at',
	} = filtri;

	// URLSearchParams si occupa della codifica: spazi e accenti nella query
	const parametri = new URLSearchParams({ limit: String(limit), ordering });

	if (search) {
		parametri.set('search', search);
	}

	if (newsSite) {
		parametri.set('news_site', newsSite);
	}

	return getJSON<ArticlesResponse>(
		`${BASE_URL}/articles/?${parametri.toString()}`,
	);
}

// Il singolo articolo arriva senza involucro: e' direttamente un News
export function getArticolo(id: string): Promise<News> {
	return getJSON<News>(`${BASE_URL}/articles/${id}/`);
}

// L'elenco delle testate, per riempire la tendina dei filtri
export function getInfo(): Promise<ApiInfo> {
	return getJSON<ApiInfo>(`${BASE_URL}/info/`);
}