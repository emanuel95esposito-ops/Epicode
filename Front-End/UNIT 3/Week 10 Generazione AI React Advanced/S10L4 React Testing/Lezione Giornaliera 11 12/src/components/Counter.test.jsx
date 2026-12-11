import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Counter from './Counter';
import { describe, expect, it } from 'vitest';

// describe raggruppa test correlati, non è obbligatoria, ma organizza l'output dei test. it e test sono sinonimi; describe, it e expext sono globali (nel vite.config.js globals deve essere impostato a true).
describe('Counter', () => {
	it('parte da zero', () => {
		// 1. render: monta il componente nel jsdom
		render(<Counter />);

		//2. individuazione + 4. assertion (non c'è interazione perché è soltanto la verifica del valore iniziale)
		expect(
			screen.getByRole('heading', { name: /conteggio: 0/i }),
		).toBeInTheDocument();
	});

	it('aumenta di 1 a ogni click su Incrementa', async () => {
		const user = userEvent.setup();
		render(<Counter />);

		// Cercare il button come lo cercherebbe un utente: ruolo e testo
		const incrementButton = screen.getByRole('button', {
			name: /incrementa/i,
		});

		// interazione: asincrona, quindi await, simula il click sul button
		await user.click(incrementButton);
		expect(
			screen.getByRole('heading', { name: /conteggio: 1/i }),
		).toBeInTheDocument();

		await user.click(incrementButton);
		expect(
			screen.getByRole('heading', { name: /conteggio: 2/i }),
		).toBeInTheDocument();
	});

	it('Il button Azzera è disabilitato quando conteggio è 0 e azzera il conteggio', async () => {
		const user = userEvent.setup();
		render(<Counter />);
		const resetButton = screen.getByRole('button', { name: /azzera/i });

		expect(resetButton).toBeDisabled();
		await user.click(screen.getByRole('button', { name: /incrementa/i }));
		expect(resetButton).toBeEnabled();

		await user.click(resetButton);
		expect(
			screen.getByRole('heading', { name: /conteggio: 0/i }),
		).toBeInTheDocument();
	});
});
