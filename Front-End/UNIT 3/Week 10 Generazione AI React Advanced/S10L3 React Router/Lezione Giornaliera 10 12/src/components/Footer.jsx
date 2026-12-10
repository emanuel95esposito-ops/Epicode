import { Container } from 'react-bootstrap';

const Footer = () => {
	return (
		<Container
			as='footer'
			fluid
			className='mt-auto bg-dark text-light text-center py-2'
		>
			Gestione utenti - &copy; FS0326
		</Container>
	);
};

export default Footer;
