import React from 'react';
import { Text, View, TouchableOpacity } from 'react-native';
import { styles } from './CommonStyles';

export default function ProdutoItem(props) {
  return (
    <View style={styles.itemsContainer}>
      <Text style={styles.textItem}>
        {props.produto.codigo} - {props.produto.nome}
      </Text>
      <Text>Quantidade: {props.produto.quantidade}</Text>
      <TouchableOpacity style={styles.deleteButton} onPress={props.onDelete}>
        <Text style={{ color: 'white' }}>X</Text>
      </TouchableOpacity>
    </View>
  );
}
