import { Route, Routes } from 'react-router';
import { useEffect } from 'react';
import { useAppSelector } from './redux/hooks';
import ArticlesList from './components/ArticlesList';
import ArticleDetail from './components/ArticleDetail';
import NotFound from './components/NotFound';
import CustomNavbar from './components/fixedComponents/CustomNavbar';
import Favourites from './components/Favourites';
import BackToTop from './components/fixedComponents/BackToTop';

function App() {
	const tema = useAppSelector((state) => state.tema.attuale);

	// l'attributo sta su <html>, fuori da React: va scritto a mano a ogni cambio
	useEffect(() => {
		document.documentElement.setAttribute('data-bs-theme', tema);
	}, [tema]);

	return (
		<>
			<CustomNavbar />
			<Routes>
				<Route path='/' element={<ArticlesList />} />
				<Route path='/articoli/:id' element={<ArticleDetail />} />
				<Route path='/preferiti' element={<Favourites />} />
				<Route path='*' element={<NotFound />} />
			</Routes>
			<BackToTop />
		</>
	);
}

export default App;
