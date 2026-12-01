//App.jsx è il componente padre, l'unico chiamato da main.jsx (porta d'accesso dell'applicazione).
//Un file .jsx scritto in Pascal Case (con l'iniziale maiuscola) è riconosciuto come un componente React, e per essere riconosciuto come tale dall'applicazione DEVE essere scritto in Pascal Case.
import Card from './components/Card';
import List from './components/List';
import Title from './components/Title';
import './App.css';

const App = () => {
	return (
		<>
			<Title name='FS0326' company='Epicode' />
			<Title name='Replica del componente title' />
			<Card title='Lista dinamica'>
				<List item = 'Quarto' />
			</Card>
		</>
	);
}

export default App;
