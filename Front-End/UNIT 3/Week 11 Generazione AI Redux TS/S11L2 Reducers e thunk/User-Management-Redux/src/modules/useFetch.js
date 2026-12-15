import { useState, useEffect, useCallback } from 'react';

export const useFetch = (fetchUrl) => {
	const [data, setData] = useState([]);
	const [isLoading, setIsLoading] = useState(false);
	const [fetchError, setFetchError] = useState(null);

	useEffect(() => {
		const controller = new AbortController();

		const loadData = async () => {
			setIsLoading(true);
			setFetchError(null);

			try {
				const response = await fetch(fetchUrl, {
					signal: controller.signal,
				});
				if (!response.ok)
					throw new Error(
						`Errore fetch ${response.status}: ${await response.text()}`,
					);
				setData(await response.json());
			} catch (err) {
				if (err.name !== 'AbortError') setFetchError(err.message);
			} finally {
				if (!controller.signal.aborted) setIsLoading(false);
			}
		};
		loadData();
		return () => controller.abort();
	}, [fetchUrl]);

	const deleteUser = useCallback(
		async (userId) => {
			try {
				const response = await fetch(`${fetchUrl}/${userId}`, {
					method: 'DELETE',
				});
				if (!response.ok)
					throw new Error(
						`Errore nella cancellazione ${response.status}: ${await response.text()}`,
					);
				setData((prev) => prev.filter((user) => user.id !== userId));
                console.log('Utente cancellato!');
			} catch (err) {
				setFetchError(err.message);
			}
		},
		[fetchUrl],
	);

	const addUser = useCallback((newUser) => {
		setData((prev) => [...prev, { ...newUser, id: crypto.randomUUID() }]);
	}, []);

	return { data, isLoading, fetchError, deleteUser, addUser };
};
