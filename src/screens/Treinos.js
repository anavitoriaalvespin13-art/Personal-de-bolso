import React, { useState } from 'react';
import { View, Text, ScrollView, Image, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Cartao from '../components/Cartao';
import Botao from '../components/Botao';
import Segmentos from '../components/Segmentos';
import { colors } from '../theme';

const EXERCICIOS = ['Agachamento', 'Flexão de braço', 'Avanço'];

export default function Treinos({ navigation }) {
  const [aba, setAba] = useState('Para você');

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Text style={styles.titulo}>Treinos</Text>
        <Segmentos opcoes={['Para você', 'Meus treinos']} ativo={aba} aoMudar={setAba} />

        {aba === 'Para você' ? (
          <Cartao>
            <Image source={require('../assets/agachamento.png')} style={{ width: '100%', height: 170, borderRadius: 14 }} resizeMode="cover" />
            <Text style={styles.nome}>Treino de Força (Iniciante)</Text>
            <Text style={styles.suave}>⏱ 25 min • 8 exercícios</Text>
            <Botao texto="Iniciar treino" style={{ marginVertical: 14 }}
              aoPressionar={() => navigation.navigate('DetalheExercicio')} />
            <Text style={styles.sub}>Exercícios incluídos:</Text>
            {EXERCICIOS.map((e) => (
              <View key={e} style={styles.linha}>
                <Ionicons name="checkmark-circle" size={20} color={colors.limao} />
                <Text style={{ color: colors.texto }}>{e}</Text>
              </View>
            ))}
          </Cartao>
        ) : (
          <Cartao>
            <Text style={styles.suave}>Você ainda não criou treinos. Em breve você poderá montar os seus aqui.</Text>
          </Cartao>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.fundo },
  titulo: { color: colors.texto, fontSize: 26, fontWeight: '800', marginBottom: 16 },
  nome: { color: colors.texto, fontSize: 20, fontWeight: '800', marginTop: 8 },
  suave: { color: colors.textoSuave, marginTop: 4 },
  sub: { color: colors.texto, fontWeight: '700', marginBottom: 8 },
  linha: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 5 },
});
