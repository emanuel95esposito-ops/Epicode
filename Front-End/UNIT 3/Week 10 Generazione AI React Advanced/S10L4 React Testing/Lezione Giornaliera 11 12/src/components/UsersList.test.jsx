import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, vi } from 'vitest';
import UsersList from './UsersList';

const users = [
	{
		id: 1,
		name: 'Leanne Graham',
	},
	{
		id: 2,
		name: 'Ervin Howell',
	},
	{
		id: 3,
		name: 'Clementine Bauch',
	},
];

const okResponse = (data) => async () =>
	new Response(JSON.stringify(data), { status: 200 });

describe('UsersList', () => {
	beforeEach(() => {
		vi.spyOn(globalThis, 'fetch').mockImplementation(okResponse(users));
	});

	afterEach(() => {
		vi.restoreAllMocks();
	});

	it('mostra prima lo spinner e poi gli utenti caricati', async () => {
		render(<UsersList />);
		expect(screen.getByRole('status')).toBeInTheDocument();
		expect(await screen.findByText('Leanne Graham')).toBeInTheDocument();
		expect(screen.getAllByRole('listitem')).toHaveLength(users.length);
		expect(screen.queryByRole('status')).not.toBeInTheDocument();
		expect(fetch).toHaveBeenCalledTimes(1);
	});

	it("filtra la lista all'onChange mentre si scrive, case insensitive", async () => {
		const user = userEvent.setup();
		render(<UsersList />);
		await screen.findByText('Leanne Graham');
		await user.type(
			screen.getByRole('searchbox', { name: /cerca un utente/i }),
			'ERVIN',
		);

		expect(screen.getAllByRole('listitem')).toHaveLength(1);
		expect(screen.getByText('Ervin Howell')).toBeInTheDocument();
		expect(screen.queryByText('Leanne Graham')).not.toBeInTheDocument();
	});

	it("Evidenzia l'utente cliccato e toglie l'evidenziazione al precedente", async () => {
		const user = userEvent.setup();
		render(<UsersList />);
		const first = await screen.findByText('Leanne Graham');
		const second = screen.getByText('Ervin Howell');

		await user.click(first);
		expect(first).toHaveClass('active');

		await user.click(second);
		expect(first).not.toHaveClass('active');
		expect(second).toHaveClass('active');
	});

	it("Mostra un messaggio se l'API risponde con un errore", async () => {
		fetch.mockImplementation(async () => new Response('', { status: 500 }));
		render(<UsersList />);

		expect(
			await screen.findByText(/errore nel caricamento: http 500/i),
		).toBeInTheDocument();
		expect(screen.queryAllByRole('listitem')).toHaveLength(0);
	});
});
