import React, { useState } from 'react';
import { View, Text, Switch, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Cartao from '../components/Cartao';
import { colors } from '../theme';

export default function Configuracoes({ navigation }) {
  const [agua, setAgua] = useState(true);
  const [refeicao, setRefeicao] = useState(true);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={28} color={colors.texto} />
        </TouchableOpacity>
        <Text style={styles.titulo}>Configurações</Text>

        <Text style={styles.sub}>Lembretes</Text>
        <Cartao>
          <View style={styles.linha}>
            <View><Text style={styles.nome}>Lembrete de água</Text><Text style={styles.suave}>09:00, 15:00, 20:00</Text></View>
            <Switch value={agua} onValueChange={setAgua} trackColor={{ true: colors.limao }} />
          </View>
          <View style={styles.linha}>
            <View><Text style={styles.nome}>Lembrete de refeição</Text><Text style={styles.suave}>07:00, 12:00, 19:00</Text></View>
            <Switch value={refeicao} onValueChange={setRefeicao} trackColor={{ true: colors.limao }} />
          </View>
        </Cartao>

        <Text style={[styles.sub, { marginTop: 20 }]}>Sobre o app</Text>
        <Cartao>
          {['Versão 1.0.0', 'Termos de uso', 'Política de privacidade', 'Aviso legal'].map((t) => (
            <View key={t} style={styles.linha}>
              <Text style={styles.nome}>{t}</Text>
              <Ionicons name="chevron-forward" size={18} color={colors.textoSuave} />
            </View>
          ))}
        </Cartao>
        <Text style={[styles.suave, { marginTop: 12 }]}>
          Aviso: as informações são estimativas e não substituem nutricionista ou médico.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.fundo },
  titulo: { color: colors.texto, fontSize: 26, fontWeight: '800', marginVertical: 8 },
  sub: { color: colors.texto, fontWeight: '700', fontSize: 16, marginVertical: 8 },
  linha: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10 },
  nome: { color: colors.texto, fontSize: 15 },
  suave: { color: colors.textoSuave, fontSize: 13 },
});
