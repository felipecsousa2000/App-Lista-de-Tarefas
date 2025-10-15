import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function TarefaItem({ titulo }) {
  return (
    <View style={styles.item}>
      <Text style={styles.texto}>{titulo}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    backgroundColor: '#f2f2f2',
    padding: 10,
    marginVertical: 5,
    borderRadius: 8,
  },
  texto: {
    fontSize: 16,
  },
});
