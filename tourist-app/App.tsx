import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import PanicScreen from './screens/PanicScreen';
import SafetyScreen from './screens/SafetyScreen';

export type RootStackParamList = {
  Login: undefined;
  Home: undefined;
  Panic: undefined;
  Safety: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen 
          name="Login" 
          component={LoginScreen} 
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="Panic" 
          component={PanicScreen} 
          options={{ 
            headerShown: true,
            title: 'Emergency Alert',
            headerStyle: { backgroundColor: '#ef4444' },
            headerTintColor: '#fff',
          }}
        />
        <Stack.Screen 
          name="Safety" 
          component={SafetyScreen} 
          options={{ 
            headerShown: true,
            title: 'Safety Information',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
