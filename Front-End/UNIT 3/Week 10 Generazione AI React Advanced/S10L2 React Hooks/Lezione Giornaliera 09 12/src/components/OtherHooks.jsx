import { useContext, useRef } from 'react';
import { ThemeContext } from '../modules/ThemeContext';
import { Button, Form, InputGroup } from 'react-bootstrap';

const myText = 'Pippo';

const OtherHooks = () => {
	// Riceve il valore da App senza passaggio di props
	const { actualTheme } = useContext(ThemeContext);
	// useRef: riferimento a un elemento del DOM
	const inputRef = useRef(myText);
    const print = inputRef.current;

	return (
		<div className='p-3 border rounded mb-3'>
			<p className='mb-2'>
				Tema letto dal context: <strong>{actualTheme}</strong>
			</p>
			<InputGroup>
				<Form.Control
					ref={inputRef}
					placeholder='Cerca...'
					aria-label='cerca'
                    value={print}
				/>
				<Button onClick={() => inputRef.current.focus()}>
					Evidenzia l'input
				</Button>
			</InputGroup>
		</div>
	);
};

export default OtherHooks;
