import './App.css';
import Button from './components/Button.jsx';
import Image from './components/Image.jsx';
import reactLogo from './assets/img/reactLogo.png';
import webDev from './assets/img/webDev.png';

const App = () => {
	return (
		<div className='app'>
			<Button testo='Sono un button' />
			<Image immagine={reactLogo} descrizione='Il logo di React' />
			<Image immagine={webDev} descrizione='Uno sviluppatore al computer' />
			<Button testo='Sono un nuovo button, sto altrove' />
		</div>
	);
};

export default App;
