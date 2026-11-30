import React, { useState } from 'react';
import { View, Text, Image, ScrollView, Alert, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import Cartao from '../components/Cartao';
import Botao from '../components/Botao';
import { colors } from '../theme';

// Resultado de exemplo (depois virá da IA pela API)
const ITENS = [
  { nome: 'Frango grelhado', g: 120 },
  { nome: 'Arroz branco', g: 100 },
  { nome: 'Brócolis', g: 80 },
];

export default function FotoRefeicao({ navigation }) {
  const [foto, setFoto] = useState(null);

  async function tirarFoto() {
    const permissao = await ImagePicker.requestCameraPermissionsAsync();
    if (!permissao.granted) {
      Alert.alert('Permissão necessária', 'Libere o acesso à câmera para fotografar a refeição.');
      return;
    }
    const resultado = await ImagePicker.launchCameraAsync({ quality: 0.6 });
    if (!resultado.canceled) setFoto(resultado.assets[0].uri);
  }

  async function escolherDaGaleria() {
    const resultado = await ImagePicker.launchImageLibraryAsync({ quality: 0.6 });
    if (!resultado.canceled) setFoto(resultado.assets[0].uri);
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Text style={styles.titulo}>Foto da refeição</Text>
        <View style={styles.moldura}>
          {foto ? (
            <Image source={{ uri: foto }} style={{ width: '100%', height: '100%', borderRadius: 18 }} />
          ) : (
            <View style={{ alignItems: 'center' }}>
              <Ionicons name="camera" size={48} color={colors.textoSuave} />
              <Text style={styles.suave}>Nenhuma foto ainda</Text>
            </View>
          )}
        </View>
        <Botao texto="📷  Tirar foto" tipo="limao" aoPressionar={tirarFoto} />
        <Botao texto="Escolher da galeria" tipo="contorno" style={{ marginTop: 10 }} aoPressionar={escolherDaGaleria} />

        {foto && (
          <Cartao style={{ marginTop: 16 }}>
            <Text style={styles.sub}>Resultado da IA</Text>
            {ITENS.map((i) => (
              <View key={i.nome} style={styles.linha}>
                <Text style={{ color: colors.texto }}>{i.nome}</Text>
                <Text style={styles.suave}>{i.g} g</Text>
              </View>
            ))}
            <Text style={{ color: colors.limao, fontWeight: '700', marginTop: 8 }}>
              420 kcal   P: 35g   C: 40g   G: 8g
            </Text>
            <View style={{ flexDirection: 'row', gap: 10, marginTop: 12 }}>
              <Botao texto="Editar" tipo="contorno" style={{ flex: 1 }} aoPressionar={() => Alert.alert('Em breve', 'Edição dos itens.')} />
              <Botao texto="Salvar" style={{ flex: 1 }} aoPressionar={() => navigation.goBack()} />
            </View>
          </Cartao>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.fundo },
  titulo: { color: colors.texto, fontSize: 22, fontWeight: '800', marginBottom: 16 },
  moldura: { height: 240, borderRadius: 18, borderWidth: 2, borderColor: colors.roxo, borderStyle: 'dashed',
    alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  sub: { color: colors.texto, fontWeight: '700', fontSize: 16, marginBottom: 8 },
  suave: { color: colors.textoSuave },
  linha: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
});
