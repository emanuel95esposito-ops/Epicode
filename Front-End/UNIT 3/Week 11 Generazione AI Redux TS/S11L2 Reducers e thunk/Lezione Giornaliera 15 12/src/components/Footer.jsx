const thisYear = new Date().getFullYear();

const Footer = () => {
	return (
		<footer className='epizon-footer'>
			<span className='text-muted'>BOOK STORE &copy;{thisYear}</span>
		</footer>
	);
};

export default Footer;
