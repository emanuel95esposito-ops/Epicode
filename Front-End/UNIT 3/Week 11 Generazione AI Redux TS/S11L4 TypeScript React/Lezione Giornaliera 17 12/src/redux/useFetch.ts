import { useEffect, useState } from 'react';

// Hook generico: il tipo T sarà fissato quando l'hook viene usato
interface FetchState<T> {
	data: T | null;
	isLoading: boolean;
	fetchError: string | null;
}

export const useFetch = <T>(url: string): FetchState<T> => {
	const [data, setData] = useState<T | null>(null);
	const [isLoading, setIsLoading] = useState(true);
	const [fetchError, setFetchError] = useState<string | null>(null);

	useEffect(() => {
		const controller = new AbortController();
		const load = async () => {
			setIsLoading(true);
			setFetchError(null);
			try {
				const response = await fetch(url, {
					signal: controller.signal,
				});
				if (!response.ok) throw new Error(`HTTP ${response.status}`);
				const bookData: T = await response.json();
				setData(bookData);
			} catch (err) {
				if (err instanceof Error && err.name !== 'AbortError')
					setFetchError(err.message);
			} finally {
				if (!controller.signal.aborted) setIsLoading(false);
			}
		};
		load();
		return () => controller.abort();
	}, [url]);

	return { data, isLoading, fetchError };
};
