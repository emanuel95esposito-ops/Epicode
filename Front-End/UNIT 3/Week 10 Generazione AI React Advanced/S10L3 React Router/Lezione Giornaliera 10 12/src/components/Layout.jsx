import { useState } from 'react';
import { Outlet } from 'react-router';
import { ThemeContext } from '../modules/ThemeContext';
import CustomNavbar from './CustomNavbar';
import Footer from './Footer';

const Layout = () => {
	// Lo stato del tema vive qui, nel componente che avvolge tutta l'app
	const [actualTheme, setActualTheme] = useState('light');

	const changeTheme = () => {
		setActualTheme((theme) => (theme === 'light' ? 'dark' : 'light'));
	};

	return (
		// Il Provider rende tema e funzione disponibili a tutti i componenti figli
		<ThemeContext value={{ actualTheme, changeTheme }}>
			<div
				className='d-flex flex-column min-vh-100'
				data-bs-theme={actualTheme}
			>
				<CustomNavbar />
				<main className='flex-grow-1 py-3 bg-body text-body'>
					{/* Questo elemento visualizzerà la pagina della rotta corrente */}
					<Outlet />
				</main>
				<Footer />
			</div>
		</ThemeContext>
	);
};

export default Layout;
