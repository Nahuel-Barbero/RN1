import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../App';

// Tipos para la prop de la ruta
type WelcomeScreenRouteProp = RouteProp<RootStackParamList, 'Welcome'>;

type Props = {
  route: WelcomeScreenRouteProp;
};

const WelcomeScreen: React.FC<Props> = ({ route }) => {
  // Extrae el objeto 'user' de los parámetros de la ruta
  const { user } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>¡Bienvenido!</Text>
      <Text style={styles.text}>Has iniciado sesión correctamente.</Text>
      <View style={styles.infoContainer}>
        <Text style={styles.infoLabel}>Usuario:</Text>
        <Text style={styles.infoValue}>{user.username}</Text>
        <Text style={styles.infoLabel}>Email:</Text>
        <Text style={styles.infoValue}>{user.email}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  text: {
    fontSize: 18,
    marginBottom: 20,
    textAlign: 'center',
  },
  infoContainer: {
    marginTop: 20,
    padding: 20,
    borderRadius: 8,
    backgroundColor: '#fff',
    width: '90%',
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#555',
  },
  infoValue: {
    fontSize: 18,
    marginBottom: 10,
  },
});

export default WelcomeScreen;
