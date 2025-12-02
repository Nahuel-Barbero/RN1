import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from './screens/LoginScreen';
import WelcomeScreen from './screens/WelcomeScreen';

// Define el tipo para los parámetros de la ruta
export type RootStackParamList = {
  Login: undefined; // La pantalla de Login no recibe parámetros
  Welcome: { user: { id: number; username: string; email: string } }; // La pantalla de Bienvenida recibe un objeto de usuario
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen 
          name="Login" 
          component={LoginScreen} 
          options={{ title: 'Inicio de Sesión' }} 
        />
        <Stack.Screen 
          name="Welcome" 
          component={WelcomeScreen} 
          options={{ title: 'Bienvenido' }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
