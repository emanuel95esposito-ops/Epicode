import { useEffect, useState } from 'react';
import { Button } from 'react-bootstrap';
import { FaChevronUp } from 'react-icons/fa6';

function BackToTop() {
	const [visibile, setVisibile] = useState(false);

	useEffect(() => {
		const controlla = () => setVisibile(window.scrollY > 400);

		window.addEventListener('scroll', controlla);

		// la pulizia toglie il listener: senza, se ne accumulerebbe uno a ogni montaggio
		return () => window.removeEventListener('scroll', controlla);
	}, []);

	if (!visibile) return null;

	return (
		<Button
			variant='primary'
			className='position-fixed bottom-0 end-0 m-4 rounded-circle d-flex align-items-center justify-content-center shadow'
			style={{ width: 48, height: 48 }}
			onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
			aria-label='Torna su'
		>
			<FaChevronUp />
		</Button>
	);
}

export default BackToTop;
