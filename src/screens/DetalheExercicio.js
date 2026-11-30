import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, Image, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Cartao from '../components/Cartao';
import Botao from '../components/Botao';
import { colors } from '../theme';

const PASSOS = ['Mantenha as costas retas', 'Flexione os joelhos', 'Desça até 90°'];

export default function DetalheExercicio({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={28} color={colors.texto} />
        </TouchableOpacity>
        <Text style={styles.titulo}>Agachamento</Text>

        <View style={styles.imagem}>
          <Image source={require('../assets/agachamento.png')} style={{ width: '100%', height: '100%', borderRadius: 18 }} resizeMode="cover" />
        </View>

        <Text style={styles.sub}>Como fazer:</Text>
        {PASSOS.map((p) => (
          <View key={p} style={styles.linha}>
            <Ionicons name="checkmark-circle" size={20} color={colors.limao} />
            <Text style={{ color: colors.texto }}>{p}</Text>
          </View>
        ))}

        <Cartao style={styles.alerta}>
          <Ionicons name="warning" size={22} color={colors.alerta} />
          <Text style={{ color: colors.alerta, flex: 1 }}>Evite deixar os joelhos colapsarem para dentro.</Text>
        </Cartao>

        <View style={styles.numeros}>
          <View style={styles.numero}><Text style={styles.valor}>3</Text><Text style={styles.suave}>séries</Text></View>
          <View style={styles.numero}><Text style={styles.valor}>15</Text><Text style={styles.suave}>repetições</Text></View>
          <View style={styles.numero}><Text style={styles.valor}>45s</Text><Text style={styles.suave}>descanso</Text></View>
        </View>

        <Botao texto="Marcar como feito" aoPressionar={() => {
          Alert.alert('Muito bem! 💪', 'Exercício concluído.');
          navigation.goBack();
        }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.fundo },
  titulo: { color: colors.texto, fontSize: 26, fontWeight: '800', marginVertical: 8 },
  imagem: { height: 180, borderRadius: 18, backgroundColor: colors.card, alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  sub: { color: colors.texto, fontWeight: '700', fontSize: 16, marginBottom: 8 },
  linha: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 4 },
  alerta: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 16, borderColor: colors.alerta },
  numeros: { flexDirection: 'row', gap: 10, marginVertical: 16 },
  numero: { flex: 1, backgroundColor: colors.card, borderRadius: 14, padding: 12, alignItems: 'center' },
  valor: { color: colors.texto, fontSize: 22, fontWeight: '800' },
  suave: { color: colors.textoSuave, fontSize: 12 },
});
