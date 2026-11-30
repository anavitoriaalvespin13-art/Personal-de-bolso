import React from 'react';
import { View } from 'react-native';
import { colors } from '../theme';

// Barra de progresso: valor e meta
export default function Barra({ valor, meta, cor = colors.limao }) {
  const pct = Math.min(100, Math.round((valor / meta) * 100));
  return (
    <View style={{ height: 8, backgroundColor: colors.borda, borderRadius: 8, marginTop: 8 }}>
      <View style={{ width: pct + '%', height: 8, backgroundColor: cor, borderRadius: 8 }} />
    </View>
  );
}
