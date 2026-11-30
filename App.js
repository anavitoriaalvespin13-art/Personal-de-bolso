import React from 'react';
import { StatusBar } from 'expo-status-bar';
import Navegacao from './src/navigation';

export default function App() {
  return (
    <>
      <StatusBar style="light" />
      <Navegacao />
    </>
  );
}
