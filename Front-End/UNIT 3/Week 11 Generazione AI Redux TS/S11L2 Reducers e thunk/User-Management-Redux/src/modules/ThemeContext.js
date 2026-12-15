import { createContext } from 'react';

export const ThemeContext = createContext({
	actualTheme: 'light',
	changeTheme: () => {},
});
