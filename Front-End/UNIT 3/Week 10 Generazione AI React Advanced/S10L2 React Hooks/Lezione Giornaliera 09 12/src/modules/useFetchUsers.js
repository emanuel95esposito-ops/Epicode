import { useState, useEffect } from 'react';

export const useFetchUsers = (fetchUrl) => {
	const [users, setUsers] = useState(null);
	const [isLoading, setIsLoading] = useState(false);
	const [fetchError, setFetchError] = useState(null);

	useEffect(() => {
		const controller = new AbortController();

		const loadUsers = async () => {
			setIsLoading(true);
			setFetchError(null);

			try {
				const response = await fetch(fetchUrl, {
					signal: controller.signal,
				});
				if (!response.ok)
					throw new Error(
						`Errore fetch ${response.status}: ${response.text()}`,
					);
				setUsers(await response.json());
			} catch (err) {
				if (err.name !== 'AbortError') setFetchError(err.message);
			} finally {
				if (!controller.signal.aborted) setIsLoading(false);
			}
		};
		loadUsers();
		return () => controller.abort();
	}, [fetchUrl]);

    console.log(users);

	return { users, isLoading, fetchError };
};