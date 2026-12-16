import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { FETCH_URL } from './api';

// builder.query legge, parte da sola
// builder.mutation modifica, parte all'onClick

export const usersApi = createApi({
	reducerPath: 'usersApi',
	baseQuery: fetchBaseQuery({ baseUrl: FETCH_URL }),
	endpoints: (builder) => ({
		// GET
		getUsers: builder.query({
			query: () => '',
		}),

		// POST
		addUser: builder.mutation({
			query: (newUser) => ({
				url: '',
				method: 'POST',
				body: newUser,
			}),
			transformResponse: (createdUser) => ({
				...createdUser,
				id: crypto.randomUUID(),
			}),
		}),

		// PATCH
		updateUser: builder.mutation({
			query: ({ id, changes }) => ({
				url: `/${id}`,
				method: 'PATCH',
				body: changes,
			}),
			transformResponse: (response, meta, { id, changes }) => ({
				id,
				changes,
			}),
		}),
	}),
});

export const {
    useGetUsersQuery,
    useAddUserMutation,
    useUpdateUserMutation
} = usersApi;
