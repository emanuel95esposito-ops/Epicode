import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// RTK Query: si dichiarano gli endpoint e la libreria genera automaticamente gli hook necessari, con cache. data, isLoading e error sono già inclusi: non servono slice, thunk, extrareducers
export const booksApi = createApi({
	reducerPath: 'booksApi',
	baseQuery: fetchBaseQuery({
		baseUrl: 'https://striveschool-api.herokuapp.com/',
	}),
	endpoints: (build) => ({
		getBooks: build.query({ query: () => 'food-books' }),
	}),
});

export const { useGetBooksQuery } = booksApi;
