const thisYear = new Date().getFullYear();

const Footer = () => (
	<footer className='epizon-footer'>
		<span className='text-muted'>BOOK STORE &copy;{thisYear}</span>
	</footer>
);

export default Footer;
