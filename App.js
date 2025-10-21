import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { AuthContextProvider } from './utils/context/auth/AuthContext';
import Main from './screens/Main';

export default function App() {
	const [loaded, error] = useFonts({
		'OpenSans-Regular': require('./assets/fonts/OpenSans-Regular.ttf'),
		'OpenSans-Bold': require('./assets/fonts/OpenSans-Bold.ttf'),
	});

	if (!loaded && !error) {
		return null; // or a loading screen
	}

	return (
		<SafeAreaProvider>
			<StatusBar style='light' />
			<AuthContextProvider>
				<Main />
			</AuthContextProvider>
		</SafeAreaProvider>
	);
}

const styles = StyleSheet.create({});
