import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../theme';

// Abas de texto (ex.: Hoje / Semana / Mês)
export default function Segmentos({ opcoes, ativo, aoMudar }) {
  return (
    <View style={styles.linha}>
      {opcoes.map((o) => (
        <TouchableOpacity key={o} style={[styles.item, ativo === o && styles.ativo]} onPress={() => aoMudar(o)}>
          <Text style={[styles.texto, ativo === o && { color: colors.texto, fontWeight: '700' }]}>{o}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  linha: { flexDirection: 'row', backgroundColor: colors.card, borderRadius: 14, padding: 4, marginBottom: 16 },
  item: { flex: 1, padding: 10, alignItems: 'center', borderRadius: 10 },
  ativo: { backgroundColor: colors.roxo },
  texto: { color: colors.textoSuave },
});
