import { Container } from 'react-bootstrap';

const now = new Date().getFullYear();

const Footer = () => {
	return (
		<Container
			fluid
			as='footer'
			className='bg-dark text-light text-center py-3 mt-4'
		>
			<h5 className='mb-0'>EpiRestaurant - {now}</h5>
		</Container>
	);
};

export default Footer;
