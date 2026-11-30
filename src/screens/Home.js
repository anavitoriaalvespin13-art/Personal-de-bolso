import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Cartao from '../components/Cartao';
import Barra from '../components/Barra';
import Botao from '../components/Botao';
import { colors } from '../theme';

export default function Home({ navigation }) {
  const [agua, setAgua] = useState(1200); // ml
  const metaAgua = 2500;
  const calorias = 1450, metaCal = 2200;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Text style={styles.ola}>Olá, atleta! 💪</Text>
        <Text style={styles.suave}>Que tal manter o foco hoje?</Text>

        <Cartao style={{ marginTop: 16 }}>
          <Text style={styles.suave}>Calorias de hoje</Text>
          <Text style={styles.grande}>{calorias} <Text style={styles.suave}>/ {metaCal} kcal</Text></Text>
          <Barra valor={calorias} meta={metaCal} />
          <Text style={{ color: colors.limao, marginTop: 8 }}>{metaCal - calorias} kcal restantes</Text>
        </Cartao>

        <View style={{ flexDirection: 'row', gap: 12, marginTop: 12 }}>
          <Cartao style={{ flex: 1 }}>
            <Image source={require('../assets/proteinas.png')} style={{ width: 30, height: 29 }} />
            <Text style={styles.suave}>Proteínas</Text>
            <Text style={styles.medio}>65 g</Text>
            <Text style={styles.suave}>Meta: 110 g</Text>
          </Cartao>
          <Cartao style={{ flex: 1 }}>
            <Image source={require('../assets/agua.png')} style={{ width: 30, height: 29 }} />
            <Text style={styles.suave}>Água</Text>
            <Text style={styles.medio}>{(agua / 1000).toFixed(1)} L</Text>
            <Text style={styles.suave}>Meta: {(metaAgua / 1000).toFixed(1)} L</Text>
            <TouchableOpacity onPress={() => setAgua(agua + 200)} style={styles.copo}>
              <Text style={{ color: colors.texto, fontWeight: '700' }}>+ copo</Text>
            </TouchableOpacity>
          </Cartao>
        </View>

        <Cartao style={{ marginTop: 12, flexDirection: 'row', gap: 12, alignItems: 'center' }}>
          <Image source={require('../assets/lampada.png')} style={{ width: 30, height: 45 }} resizeMode="contain" />
          <View style={{ flex: 1 }}>
            <Text style={{ color: colors.texto, fontWeight: '700' }}>Dica do dia</Text>
            <Text style={styles.suave}>Que tal adicionar iogurte, banana e aveia?</Text>
          </View>
        </Cartao>

        <Botao tipo="limao" texto="📷  Fotografar refeição" style={{ marginTop: 16 }}
          aoPressionar={() => navigation.navigate('FotoRefeicao')} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.fundo },
  ola: { color: colors.texto, fontSize: 26, fontWeight: '800' },
  suave: { color: colors.textoSuave, fontSize: 14 },
  grande: { color: colors.texto, fontSize: 38, fontWeight: '800' },
  medio: { color: colors.texto, fontSize: 26, fontWeight: '800' },
  copo: { backgroundColor: colors.roxo, borderRadius: 10, paddingVertical: 6, alignItems: 'center', marginTop: 8 },
});
