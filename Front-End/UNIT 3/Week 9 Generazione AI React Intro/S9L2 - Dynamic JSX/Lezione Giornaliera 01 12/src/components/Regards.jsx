const Regards = ({ userName, bookList = [] }) => {
	return (
		<div className='p-3 border rounded'>
			{console.log(bookList)}
			<h2>{userName ? `Ciao ${userName}` : 'Ciao utente guest'}</h2>
			{bookList.length > 0 && (
				<ul>
					{bookList.map((book) => (
						<li key={book}>{book}</li>
					))}
				</ul>
			)}
			{bookList.length === 0 && (
				<p className='text-secondary'>Lista libri vuota</p>
			)}
		</div>
	);
};

export default Regards;
