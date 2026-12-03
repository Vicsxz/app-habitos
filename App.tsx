import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { iniciarBanco } from './src/database';
import { Navegacao } from './src/navigation/Navegacao';

type Estado = 'carregando' | 'pronto' | 'erro';

export default function App() {
  const [estado, setEstado] = useState<Estado>('carregando');

  useEffect(() => {
    iniciarBanco()
      .then(() => setEstado('pronto'))
      .catch((erro) => {
        console.error('Falha ao iniciar o banco:', erro);
        setEstado('erro');
      });
  }, []);

  if (estado !== 'pronto') {
    return (
      <View style={styles.container}>
        <Text>
          {estado === 'carregando' ? 'Preparando o banco...' : 'Não foi possível abrir o banco.'}
        </Text>
        <StatusBar style="auto" />
      </View>
    );
  }

  return (
    <>
      <Navegacao />
      <StatusBar style="auto" />
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
