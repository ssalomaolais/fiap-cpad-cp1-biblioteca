import React, { useState } from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
 
export default function DetailsScreen({ navigation }) {

  const [quantidade, setQuantidade] = useState(0);
 

  const adicionarItem = () => {
    setQuantidade(quantidade + 1);
  };
 
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Coxinha de Frango</Text>
      <Text style={styles.description}>A clássica coxinha dourada e crocante.</Text>
      

      <Text style={styles.counter}>No carrinho: {quantidade}</Text>
      
      <View style={styles.buttonContainer}>
        <Button title="Adicionar ao Carrinho" onPress={adicionarItem} color="#ed145b" />
      </View>
 
      <View style={styles.buttonContainer}>
        <Button title="Voltar" onPress={() => navigation.goBack()} color="#757575" />
      </View>
    </View>
  );
}
 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    color: '#555',
    marginBottom: 40,
    textAlign: 'center',
  },
  counter: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 20,
    color: '#333',
  },
  buttonContainer: {
    marginVertical: 10,
    width: '80%',
  }
});