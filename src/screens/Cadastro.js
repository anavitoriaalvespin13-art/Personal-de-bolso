import React, { useState } from 'react';
import { Text, TextInput, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Botao from '../components/Botao';
import { colors, spacing } from '../theme';

export default function Cadastro({ navigation }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}>Criar conta</Text>
      <TextInput style={styles.campo} placeholder="Nome" placeholderTextColor={colors.textoSuave}
        value={nome} onChangeText={setNome} />
      <TextInput style={styles.campo} placeholder="E-mail" placeholderTextColor={colors.textoSuave}
        autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
      <TextInput style={styles.campo} placeholder="Senha" placeholderTextColor={colors.textoSuave}
        secureTextEntry value={senha} onChangeText={setSenha} />
      <Botao texto="Criar conta" aoPressionar={() => navigation.replace('Principal')} />
      <Botao texto="Voltar" tipo="contorno" aoPressionar={() => navigation.goBack()} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.fundo, padding: spacing.g, justifyContent: 'center', gap: 12 },
  titulo: { color: colors.texto, fontSize: 32, fontWeight: '800', marginBottom: 12 },
  campo: { backgroundColor: colors.card, borderColor: colors.borda, borderWidth: 1, borderRadius: 14,
    padding: 16, color: colors.texto },
});
