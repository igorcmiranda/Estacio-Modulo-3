import React, { useState } from 'react';
import { Text, View, TextInput, TouchableOpacity } from 'react-native';
import { Produto } from './dados/Produto';
import GestorDados from './dados/GestorDados';
import { styles } from './CommonStyles';

export default function ProdutoForm({ navigation }) {
  const gestor = new GestorDados();
  const [codigo, setCodigo] = useState('');
  const [nome, setNome] = useState('');
  const [quantidade, setQuantidade] = useState('');

  const salvar = () => {
    const prodAux = new Produto(parseInt(codigo), nome, parseInt(quantidade));
    gestor.adicionar(prodAux).then(() => navigation.navigate('ListaProd'));
  };

  return (
    <View style={styles.inputContainer}>
      <TextInput placeholder="Código" style={styles.input} onChangeText={setCodigo} value={codigo} />
      <TextInput placeholder="Nome" style={styles.input} onChangeText={setNome} value={nome} />
      <TextInput placeholder="Quantidade" style={styles.input} onChangeText={setQuantidade} value={quantidade} />
      <TouchableOpacity style={styles.button} onPress={salvar}>
        <Text style={styles.buttonText}>Salvar</Text>
      </TouchableOpacity>
    </View>
  );
}
