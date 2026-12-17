import { useState } from 'react';
import { Row, Col, Button } from 'react-bootstrap';

interface FuncComponentProps {
	subTitle: string;
	btnLabel?: string;
}

interface Message {
	text: string;
}

// Le props vanno nella firma, sonon il TIPO del component
const FuncComponent = ({
	subTitle,
	btnLabel = 'click',
}: FuncComponentProps) => {
	const [count, setCount] = useState(0); // Inferenza di tipo, dal valore iniziale
	const [myText, setMyText] = useState<Message | null>(null);

	return (
		<Row className='justify-content-center mb-4'>
			<Col xs={12} md={6} lg={4} className='text-center'>
				<h2>Functional Component</h2>
				<h3>{subTitle}</h3>
				<p>
					Valore di count: {count}, il testo che arriva è:{' '}
					{myText?.text ?? 'nessuno'}
				</p>
				<Button
					variant='primary'
					onClick={() => {
						setCount((c) => c + 1);
						setMyText({ text: 'Testo da UseState' });
					}}
				>
					{btnLabel}
				</Button>
			</Col>
		</Row>
	);
};

export default FuncComponent;
