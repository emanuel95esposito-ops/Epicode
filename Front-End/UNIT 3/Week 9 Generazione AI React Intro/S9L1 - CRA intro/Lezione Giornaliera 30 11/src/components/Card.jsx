import './Card.css';
import List from './List';

const Card = ({ title, children }) => {
	return (
		<div className='card'>
			<h2>Io sono il componente Card.jsx</h2>
			<h3>{title}</h3>
			<p>Qui arriverà un componente children</p>
            {children}
		</div>
	);
};

export default Card;
