import React, { useState } from 'react';
import { View, Text, TextInput, Image, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Botao from '../components/Botao';
import { colors, spacing } from '../theme';

export default function Login({ navigation }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <View style={{ alignItems: 'center', marginBottom: 24 }}>
        <Image source={require('../assets/logo.png')} style={{ width: 110, height: 73 }} resizeMode="contain" />
        <Text style={styles.titulo}>Personal de Bolso</Text>
        <Text style={styles.subtitulo}>Faça login para continuar</Text>
      </View>
      <TextInput style={styles.campo} placeholder="E-mail" placeholderTextColor={colors.textoSuave}
        autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
      <TextInput style={styles.campo} placeholder="Senha" placeholderTextColor={colors.textoSuave}
        secureTextEntry value={senha} onChangeText={setSenha} />
      <Botao texto="Entrar" aoPressionar={() => navigation.replace('Principal')} />
      <Text style={styles.ou}>ou</Text>
      <Botao texto="Criar conta" tipo="contorno" aoPressionar={() => navigation.navigate('Cadastro')} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.fundo, padding: spacing.g, justifyContent: 'center' },
  titulo: { color: colors.texto, fontSize: 30, fontWeight: '800', marginTop: 8 },
  subtitulo: { color: colors.textoSuave, fontSize: 16, marginTop: 4 },
  campo: { backgroundColor: colors.card, borderColor: colors.borda, borderWidth: 1, borderRadius: 14,
    padding: 16, color: colors.texto, marginBottom: 14 },
  ou: { color: colors.textoSuave, textAlign: 'center', marginVertical: 14 },
});
