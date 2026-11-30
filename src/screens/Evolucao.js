import React, { useState } from 'react';
import { View, Text, ScrollView, Image, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Polyline, Circle } from 'react-native-svg';
import { Ionicons } from '@expo/vector-icons';
import Cartao from '../components/Cartao';
import Segmentos from '../components/Segmentos';
import { colors } from '../theme';

const DADOS = { '1M': [60, 61.5, 62.5, 63.2], '3M': [57, 58.5, 60, 61, 62, 63.2], '6M': [54, 56, 58, 60, 62, 63.2], '1A': [50, 53, 56, 59, 63.2] };

export default function Evolucao() {
  const [periodo, setPeriodo] = useState('1M');
  const pontos = DADOS[periodo];
  const L = 300, A = 130, min = Math.min(...pontos) - 1, max = Math.max(...pontos) + 1;
  const xy = pontos.map((v, i) => [10 + (i * (L - 20)) / (pontos.length - 1), A - 10 - ((v - min) / (max - min)) * (A - 20)]);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Text style={styles.titulo}>Sua evolução</Text>
        <Segmentos opcoes={['1M', '3M', '6M', '1A']} ativo={periodo} aoMudar={setPeriodo} />

        <Cartao>
          <Text style={styles.sub}>Peso (kg)</Text>
          <Svg width="100%" height={A} viewBox={`0 0 ${L} ${A}`}>
            <Polyline points={xy.map((p) => p.join(',')).join(' ')} fill="none" stroke={colors.roxo} strokeWidth="3" />
            {xy.map((p, i) => <Circle key={i} cx={p[0]} cy={p[1]} r="5" fill={colors.roxo} />)}
          </Svg>
          <Text style={styles.suave}>Último registro: {pontos[pontos.length - 1]} kg</Text>
        </Cartao>

        <Cartao style={{ marginTop: 12 }}>
          <Text style={styles.sub}>Medidas</Text>
          <View style={styles.linha}><Text style={styles.suave}>Cintura</Text><Text style={styles.valor}>68 cm</Text></View>
          <View style={styles.linha}><Text style={styles.suave}>Quadril</Text><Text style={styles.valor}>96 cm</Text></View>
        </Cartao>

        <Cartao style={{ marginTop: 12, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Image source={require('../assets/trofeu.png')} style={{ width: 44, height: 40 }} resizeMode="contain" />
          <View>
            <Text style={{ color: colors.limao, fontSize: 20, fontWeight: '800' }}>+3 dias</Text>
            <Text style={styles.suave}>com a meta de água!</Text>
          </View>
        </Cartao>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.fundo },
  titulo: { color: colors.texto, fontSize: 26, fontWeight: '800', marginBottom: 16 },
  sub: { color: colors.texto, fontWeight: '700', marginBottom: 8 },
  suave: { color: colors.textoSuave },
  linha: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
  valor: { color: colors.texto, fontWeight: '700' },
});
