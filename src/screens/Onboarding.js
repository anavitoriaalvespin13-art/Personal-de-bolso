import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Botao from '../components/Botao';
import { colors, spacing } from '../theme';

export default function Onboarding({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.centro}>
        <Image source={require('../assets/logo.png')} style={{ width: 150, height: 99 }} resizeMode="contain" />
        <Text style={styles.titulo}>Personal{'\n'}de Bolso</Text>
        <Text style={styles.subtitulo}>Seu personal e nutricionista no seu celular.</Text>
        <Image source={require('../assets/ilustracao.png')} style={{ width: 240, height: 168, marginTop: 24 }} resizeMode="contain" />
        <View style={styles.pontos}>
          <View style={[styles.ponto, { backgroundColor: colors.roxo, width: 22 }]} />
          <View style={styles.ponto} /><View style={styles.ponto} />
        </View>
      </View>
      <Botao texto="Começar" aoPressionar={() => navigation.navigate('Login')} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.fundo, padding: spacing.g },
  centro: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  titulo: { color: colors.texto, fontSize: 40, fontWeight: '800', textAlign: 'center', marginTop: 16 },
  subtitulo: { color: colors.textoSuave, fontSize: 16, marginTop: 12, textAlign: 'center' },
  pontos: { flexDirection: 'row', gap: 6, marginTop: 28 },
  ponto: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.borda },
});
