
import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, Platform, ActivityIndicator } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';


// Tipos para la prop de navegación
type LoginScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Login'>;

type Props = {
  navigation: LoginScreenNavigationProp;
};

// ¡¡¡IMPORTANTE!!!
// Reemplaza esta dirección IP con la IP de tu computadora en tu red local.
// En Windows, puedes encontrarla abriendo cmd y escribiendo "ipconfig".
// Busca la dirección IPv4 de tu adaptador de Wi-Fi o Ethernet.

const getApiUrl = () => {
  // Si estás usando un emulador Android, usa 10.0.2.2
  if (Platform.OS === 'android') return 'http://10.0.2.2:3000/api/auth/login';
  // iOS simulator puede usar localhost; si pruebas en dispositivo físico usar la IP local
  if (Platform.OS === 'ios') return 'http://localhost:3000/api/auth/login';
  // fallback para web o dispositivos reales (cambia por tu IP local)
  return 'http://192.168.1.70:3000/api/auth/login';
};

const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    console.log('--- Iniciando handleLogin ---', { username, password });
    if (!username.trim() || !password.trim()) {
      Alert.alert('Error', 'Por favor, ingresa usuario y contraseña.');
      return;
    }

    setLoading(true);

    const API_URL = getApiUrl();
    try {
      console.log('Realizando fetch a:', API_URL);
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username: username.trim(), password: password.trim() }),
      });

      console.log('Status:', response.status);
      // Intentamos parsear cuerpo JSON con seguridad
      const data = await response.json().catch(() => null);
      console.log('Datos parseados de la respuesta:', data);

      if (!response.ok) {
        const message = data?.message || response.statusText || 'Error en la petición';
        Alert.alert('Error de inicio de sesión', message);
        setLoading(false);
        return;
      }

      if (data?.success) {
        console.log('Login exitoso. Navegando a Welcome...');
        navigation.navigate('Welcome', { user: data.user });
      } else {
        console.log('El servidor respondió con error:', data?.message);
        Alert.alert('Error de inicio de sesión', data?.message || 'Usuario o contraseña incorrectos.');
      }
    } catch (error) {
      console.error('Error en el bloque try-catch:', error);
      Alert.alert(
        'Error de red',
        'No se pudo conectar con el servidor. Revisa que el servidor esté corriendo, que la IP sea correcta y que el dispositivo/emulador tenga conexión a la máquina donde corre el backend.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bienvenido</Text>
      <TextInput
        style={styles.input}
        placeholder="Usuario"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      <Button title="Ingresar" onPress={handleLogin} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 24,
  },
  input: {
    height: 45,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 15,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
  },
});

export default LoginScreen;
