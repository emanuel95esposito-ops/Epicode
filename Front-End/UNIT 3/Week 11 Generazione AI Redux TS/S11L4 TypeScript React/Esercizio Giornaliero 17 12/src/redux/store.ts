import { configureStore } from '@reduxjs/toolkit';
import savedReducer from './savedSlice';
import temaReducer from './temaSlice';

export const store = configureStore({
	reducer: { saved: savedReducer, tema: temaReducer },
});

// I tipi non si scrivono a mano: si estraggono dallo store, cosi' restano veri dopo ogni modifica
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
