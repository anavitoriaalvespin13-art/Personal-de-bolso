import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '../theme';

export default function Cartao({ children, style }) {
  return <View style={[styles.cartao, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  cartao: { backgroundColor: colors.card, borderRadius: 18, padding: 16, borderWidth: 1, borderColor: colors.borda },
});
