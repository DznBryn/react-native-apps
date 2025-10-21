import * as SecureStore from 'expo-secure-store';
const BASE_URL = '';

export async function storeExpense(expenseData, currentToken) {
	let token = currentToken;
	try {
		const response = await fetch(`${BASE_URL}/expenses.json?auth=${token}`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify(expenseData),
		});
		if (!response.ok) {
			if (response.status === 401) {
				const credentials = await SecureStore.getItemAsync('auth');
				const email = JSON.parse(credentials).email;
				const password = JSON.parse(credentials).password;
				const response = await login(email, password);
				token = response.idToken;
				return await storeExpense(expenseData, token);
			}
			throw new Error('Failed to store expense', response.status);
		}
		const data = await response.json();

		return data;
	} catch (error) {
		console.log(error);
		throw new Error('Failed to store expense');
	}
}

export async function fetchExpenses(currentToken) {
	let token = currentToken;
	try {
		const response = await fetch(`${BASE_URL}/expenses.json?auth=${token}`);
		if (!response.ok) {
			if (response.status === 401) {
				const credentials = await SecureStore.getItemAsync('auth');
				const email = JSON.parse(credentials).email;
				const password = JSON.parse(credentials).password;
				const response = await login(email, password);
				token = response.idToken;
				return await fetchExpenses(token);
			}
			throw new Error('Failed to fetch expenses', response.status);
		}
		const data = await response.json();
		const expenses = [];
		for (const key in data) {
			expenses.push({
				id: key,
				...data[key],
			});
		}
		return expenses;
	} catch (error) {
		console.log(error);
		// throw new Error('Failed to fetch expenses', error);
	}
}

export async function updateExpense(id, expenseData, currentToken) {
	try {
		const response = await fetch(
			`${BASE_URL}/expenses/${id}.json?auth=${token}`,
			{
				method: 'PUT',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify(expenseData),
			}
		);
		if (!response.ok) {
			if (response.status === 401) {
				const credentials = await SecureStore.getItemAsync('auth');
				const email = JSON.parse(credentials).email;
				const password = JSON.parse(credentials).password;
				const response = await login(email, password);
				token = response.idToken;
				return await updateExpense(id, expenseData, token);
			}
			throw new Error('Failed to update expense', response.status);
		}
		const data = await response.json();
		return data;
	} catch (error) {
		console.log(error);
		throw new Error('Failed to update expense', error.message);
	}
}

export async function deleteExpense(id, currentToken) {
	let token = currentToken;
	try {
		const response = await fetch(
			`${BASE_URL}/expenses/${id}.json?auth=${token}`,
			{
				method: 'DELETE',
			}
		);
		if (!response.ok) {
			if (response.status === 401) {
				const credentials = await SecureStore.getItemAsync('auth');
				const email = JSON.parse(credentials).email;
				const password = JSON.parse(credentials).password;
				const response = await login(email, password);
				token = response.idToken;
				return await deleteExpense(id, token);
			}
			throw new Error('Failed to delete expense', response.status);
		}
		const data = await response.json();
		return data;
	} catch (error) {
		console.log(error);
		throw new Error(
			'Failed to delete expense',
			error.message || 'No data returned'
		);
	}
}

// Auth
const API_KEY = '';
const AUTH_URL = ({ mode, key }) =>
	`https://identitytoolkit.googleapis.com/v1/accounts:${mode}?key=${key}`;

export async function authenticate(mode, email, password) {
	try {
		const response = await fetch(`${AUTH_URL({ mode, key: API_KEY })}`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({ email, password, returnSecureToken: true }),
		});
		if (!response.ok) {
			throw new Error('Failed to authenticate', response.status);
		}
		const data = await response.json();
		await SecureStore.setItemAsync('auth', JSON.stringify({ email, password }));
		await SecureStore.setItemAsync('token', data.idToken);
		return data;
	} catch (error) {
		console.log(error);
		throw new Error('Failed to authenticate', error.message);
	}
}

export async function createUser(email, password) {
	try {
		console.log('createUser', email, password);
		return authenticate('signUp', email, password);
	} catch (error) {
		console.log(error);
		throw new Error('Failed to create user', error.message);
	}
}

export async function login(email, password) {
	try {
		console.log('login', email, password);
		return authenticate('signInWithPassword', email, password);
	} catch (error) {
		console.log(error);
		throw new Error('Failed to login', error.message);
	}
}
