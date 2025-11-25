import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import 'react-native-reanimated';

import { useColorScheme } from '@/presentation/hooks/use-color-scheme';
import PermissionCheckerProvider from '@/presentation/provider/PermissionCheckerProvider';



export const unstable_settings = {
  	anchor: '(tabs)',
};

export default function RootLayout() {
	const colorScheme = useColorScheme();

	return (
		
		<ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
			<PermissionCheckerProvider>
				<Stack
					screenOptions={{
						headerShown: false
					}}
				>
					<Stack.Screen 
						name='loading/index'
						options={{
							animation: 'none'
						}}
					/>
					
					<Stack.Screen 
						name='map/index'
						options={{
							animation: 'fade'
						}}
					/>
					
					<Stack.Screen 
						name='permissions/index'
						options={{
							animation: 'fade'
						}}
					/>
				</Stack>
			</PermissionCheckerProvider>
		</ThemeProvider>
	);
}
