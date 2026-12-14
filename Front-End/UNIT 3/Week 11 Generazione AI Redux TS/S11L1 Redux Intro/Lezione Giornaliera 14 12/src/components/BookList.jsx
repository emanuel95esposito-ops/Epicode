import SingleBook from './SingleBook';

const BookList = ({ bookSelected, changeBook, books }) => (
	<div className='mb-3'>
		{books.map((book) => (
			<SingleBook
				key={book.id}
				book={book}
				changeBook={changeBook}
				bookSelected={bookSelected}
			/>
		))}
	</div>
);

export default BookList;
