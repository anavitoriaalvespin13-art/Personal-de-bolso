import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors } from '../theme';

// tipo: 'principal' (roxo), 'contorno' (só a borda) ou 'limao' (verde-limão)
export default function Botao({ texto, aoPressionar, tipo = 'principal', style }) {
  return (
    <TouchableOpacity
      style={[styles.botao, tipo === 'contorno' && styles.contorno, tipo === 'limao' && styles.limao, style]}
      onPress={aoPressionar}
      activeOpacity={0.8}
    >
      <Text style={[styles.texto, tipo === 'limao' && { color: '#000' }]}>{texto}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  botao: { backgroundColor: colors.roxo, padding: 16, borderRadius: 14, alignItems: 'center' },
  contorno: { backgroundColor: 'transparent', borderWidth: 1, borderColor: colors.roxo },
  limao: { backgroundColor: colors.limao },
  texto: { color: colors.texto, fontSize: 16, fontWeight: '700' },
});
