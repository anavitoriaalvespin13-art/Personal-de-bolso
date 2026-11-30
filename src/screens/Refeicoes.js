import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Cartao from '../components/Cartao';
import Botao from '../components/Botao';
import Segmentos from '../components/Segmentos';
import { colors } from '../theme';

const REFEICOES = [
  { id: 1, nome: 'Café da Manhã', kcal: 350, p: 15, c: 45, g: 10, feita: true, icone: 'cafe' },
  { id: 2, nome: 'Almoço', kcal: 600, p: 35, c: 70, g: 18, feita: true, icone: 'restaurant' },
  { id: 3, nome: 'Lanche da Tarde', kcal: 250, p: 12, c: 30, g: 8, feita: false, icone: 'nutrition' },
  { id: 4, nome: 'Jantar', kcal: 400, p: 20, c: 40, g: 12, feita: false, icone: 'fast-food' },
];

export default function Refeicoes({ navigation }) {
  const [periodo, setPeriodo] = useState('Hoje');
  const [lista, setLista] = useState(REFEICOES);

  const alternar = (id) => setLista(lista.map((r) => (r.id === id ? { ...r, feita: !r.feita } : r)));

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Text style={styles.titulo}>Refeições</Text>
        <Segmentos opcoes={['Hoje', 'Semana', 'Mês']} ativo={periodo} aoMudar={setPeriodo} />
        {lista.map((r) => (
          <Cartao key={r.id} style={styles.item}>
            <View style={styles.icone}><Ionicons name={r.icone} size={24} color={colors.limao} /></View>
            <View style={{ flex: 1 }}>
              <Text style={styles.nome}>{r.nome}</Text>
              <Text style={styles.suave}>{r.kcal} kcal</Text>
              <Text style={styles.suave}>P: {r.p}g | C: {r.c}g | G: {r.g}g</Text>
            </View>
            <TouchableOpacity onPress={() => alternar(r.id)}>
              <Ionicons name={r.feita ? 'checkmark-circle' : 'ellipse-outline'} size={28}
                color={r.feita ? colors.limao : colors.textoSuave} />
            </TouchableOpacity>
          </Cartao>
        ))}
        <Botao texto="Adicionar refeição  +" aoPressionar={() => navigation.navigate('FotoRefeicao')} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.fundo },
  titulo: { color: colors.texto, fontSize: 26, fontWeight: '800', marginBottom: 16 },
  item: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10 },
  icone: { width: 48, height: 48, borderRadius: 12, backgroundColor: colors.fundo, alignItems: 'center', justifyContent: 'center' },
  nome: { color: colors.texto, fontWeight: '700', fontSize: 16 },
  suave: { color: colors.textoSuave, fontSize: 13 },
});
