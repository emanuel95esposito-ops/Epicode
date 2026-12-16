import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { API_URL } from '../api';

// RTK Query: si dichiara l'endpoint una volta e ne esce un hook gia' pronto,
// con dati, caricamento, errore e cache.
export const jobsApi = createApi({
	reducerPath: 'jobsApi',
	baseQuery: fetchBaseQuery({ baseUrl: API_URL }),
	endpoints: (build) => ({
		getJobsByCompany: build.query({
			// url vuoto: API_URL punta gia' a /jobs.
			// params diventa la query string, con la codifica inclusa:
			// ?company=Robots%20%26%20Pencils
			query: (company) => ({ url: '', params: { company } }),
			// l'API risponde { data: [...] }: all'hook serve solo l'array
			transformResponse: (response) => response.data,
		}),
	}),
});

// l'hook lo genera createApi da solo: use + nome dell'endpoint + Query
export const { useGetJobsByCompanyQuery } = jobsApi;