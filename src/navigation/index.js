import React from 'react';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme';

import Onboarding from '../screens/Onboarding';
import Login from '../screens/Login';
import Cadastro from '../screens/Cadastro';
import Home from '../screens/Home';
import Refeicoes from '../screens/Refeicoes';
import Treinos from '../screens/Treinos';
import Evolucao from '../screens/Evolucao';
import Perfil from '../screens/Perfil';
import FotoRefeicao from '../screens/FotoRefeicao';
import DetalheExercicio from '../screens/DetalheExercicio';
import Configuracoes from '../screens/Configuracoes';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const icones = {
  Início: 'home',
  Refeições: 'restaurant',
  Treinos: 'barbell',
  Evolução: 'stats-chart',
  Perfil: 'person',
};

function Abas() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.roxo,
        tabBarInactiveTintColor: colors.textoSuave,
        tabBarStyle: { backgroundColor: colors.card, borderTopColor: colors.borda },
        tabBarIcon: ({ color, size }) => (
          <Ionicons name={icones[route.name]} size={size} color={color} />
        ),
      })}
    >
      <Tab.Screen name="Início" component={Home} />
      <Tab.Screen name="Refeições" component={Refeicoes} />
      <Tab.Screen name="Treinos" component={Treinos} />
      <Tab.Screen name="Evolução" component={Evolucao} />
      <Tab.Screen name="Perfil" component={Perfil} />
    </Tab.Navigator>
  );
}

const tema = { ...DarkTheme, colors: { ...DarkTheme.colors, background: colors.fundo } };

export default function Navegacao() {
  return (
    <NavigationContainer theme={tema}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Onboarding" component={Onboarding} />
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Cadastro" component={Cadastro} />
        <Stack.Screen name="Principal" component={Abas} />
        <Stack.Screen name="FotoRefeicao" component={FotoRefeicao} />
        <Stack.Screen name="DetalheExercicio" component={DetalheExercicio} />
        <Stack.Screen name="Configuracoes" component={Configuracoes} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
