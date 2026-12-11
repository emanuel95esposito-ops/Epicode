import { useState } from 'react';
import { Button } from 'react-bootstrap';

const Counter = () => {
	const [count, setCount] = useState(0);

	return (
		<div className='text-center p-3'>
			<h3>Conteggio: {count}</h3>
			<Button variant='primary' onClick={() => setCount((c) => c + 1)}>
				Incrementa
			</Button>
			<Button
				variant='outline-secondary'
				onClick={() => setCount(0)}
				disabled={count === 0}
			>
				Azzera
			</Button>
		</div>
	);
};

export default Counter;
