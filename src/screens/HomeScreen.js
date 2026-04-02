import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
 

export default function HomeScreen({ navigation }) {
  
  const irParaDetalhes = () => {
    navigation.navigate('Details');
  };
 
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bem-vindo à Cantina!</Text>
      <Text style={styles.subtitle}>Evite filas, faça o seu pedido aqui.</Text>
        
      <TouchableOpacity style={styles.button} onPress={irParaDetalhes}>
        <Text style={styles.buttonText}>Ver Produto em Destaque</Text>
      </TouchableOpacity>
    </View>
  );
}
 

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#ed145b', 
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
  },
  button: {
    backgroundColor: '#111', 
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});