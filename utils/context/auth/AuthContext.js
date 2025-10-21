import { createContext, useEffect, useState } from 'react';
import * as SecureStore from 'expo-secure-store';

export const AuthContext = createContext({
	token: '',
	isAuthenticated: false,
	authenticate: (token) => {},
	logout: () => {},
});

export function AuthContextProvider({ children }) {
	const [token, setToken] = useState('');
	const [isAuthenticated, setIsAuthenticated] = useState(false);

	const authenticate = (token) => {
		setToken(token ?? '');
		setIsAuthenticated(true);

	};
	const logout = async () => {
    setToken('');
		setIsAuthenticated(false);
    await SecureStore.deleteItemAsync('token');
    await SecureStore.deleteItemAsync('auth');
	};

	const checkAuthState = async () => {
    // TODO: Implement refresh token logic
		try {
			const credentials = await SecureStore.getItemAsync('auth');
			const token = await SecureStore.getItemAsync('token');
			if (credentials && token !== null) {
				console.log('credentials', credentials);
				console.log('token', token);
				authenticate(token);
			}
		} catch (error) {
      console.log(error);
		}
	};

	useEffect(() => {
		checkAuthState();
	}, []);

	return (
		<AuthContext.Provider
			value={{ token, isAuthenticated, authenticate, logout }}>
			{children}
		</AuthContext.Provider>
	);
}
