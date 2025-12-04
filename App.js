import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';

// Screens
import FamilyScreen from './src/screens/FamilyScreen';
import HomeDashboard from './src/screens/HomeDashboard';
import LoginScreen from './src/screens/LoginScreen';
import NetworkScreen from './src/screens/NetworkScreen';
import OnboardingScreen from './src/screens/OnboardingScreen';
import PermissionsScreen from './src/screens/PermissionsScreen';
import ScanResultsScreen from './src/screens/ScanResultsScreen';
import ScreenAlertOverlay from './src/screens/ScreenAlertOverlay';
import SettingsScreen from './src/screens/SettingsScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <>
      <StatusBar style="light" />
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Onboarding"
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: '#0A0A0A' },
            animation: 'slide_from_right',
          }}
        >
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Home" component={HomeDashboard} />
          <Stack.Screen name="Scan" component={ScanResultsScreen} />
          <Stack.Screen name="Network" component={NetworkScreen} />
          <Stack.Screen name="Family" component={FamilyScreen} />
          <Stack.Screen name="Settings" component={SettingsScreen} />
          <Stack.Screen name="Permissions" component={PermissionsScreen} />
          <Stack.Screen
            name="Alert"
            component={ScreenAlertOverlay}
            options={{
              presentation: 'transparentModal',
              animation: 'slide_from_bottom',
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}
