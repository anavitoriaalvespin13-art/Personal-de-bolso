import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Cartao from '../components/Cartao';
import Botao from '../components/Botao';
import { colors } from '../theme';

const DADOS = [
  ['Idade', '20 anos'], ['Sexo', 'Feminino'], ['Peso', '60 kg'],
  ['Altura', '1,65 m'], ['Nível de atividade', 'Moderada'], ['Treino', 'Academia'],
];

export default function Perfil({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Text style={styles.titulo}>Meu Perfil</Text>
        <View style={{ alignItems: 'center', marginBottom: 16 }}>
          <Ionicons name="person-circle" size={96} color={colors.roxo} />
          <Text style={styles.nome}>Maria Silva</Text>
        </View>

        <Cartao style={styles.objetivo}>
          <Text style={{ color: colors.texto }}>Meu objetivo</Text>
          <Text style={styles.chip}>Ganhar Massa</Text>
        </Cartao>

        <Cartao style={{ marginTop: 12 }}>
          <Text style={styles.sub}>Dados pessoais</Text>
          {DADOS.map(([rotulo, valor]) => (
            <View key={rotulo} style={styles.linha}>
              <Text style={styles.suave}>{rotulo}:</Text>
              <Text style={{ color: colors.texto }}>{valor}</Text>
            </View>
          ))}
        </Cartao>

        <Botao texto="Editar perfil" tipo="contorno" style={{ marginTop: 12 }}
          aoPressionar={() => Alert.alert('Em breve', 'Edição do perfil.')} />

        <TouchableOpacity style={styles.config} onPress={() => navigation.navigate('Configuracoes')}>
          <Ionicons name="notifications" size={22} color={colors.texto} />
          <Text style={{ color: colors.texto, flex: 1 }}>Configurações</Text>
          <Ionicons name="chevron-forward" size={20} color={colors.textoSuave} />
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.fundo },
  titulo: { color: colors.texto, fontSize: 26, fontWeight: '800', marginBottom: 12 },
  nome: { color: colors.texto, fontSize: 20, fontWeight: '700' },
  objetivo: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  chip: { backgroundColor: colors.roxo, color: colors.texto, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10, overflow: 'hidden', fontWeight: '700' },
  sub: { color: colors.texto, fontWeight: '700', marginBottom: 6 },
  linha: { flexDirection: 'row', gap: 8, paddingVertical: 6 },
  suave: { color: colors.textoSuave },
  config: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.card, padding: 16, borderRadius: 14, marginTop: 12 },
});
