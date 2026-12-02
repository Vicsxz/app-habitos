import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { iniciarBanco } from './src/database';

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

  const mensagens: Record<Estado, string> = {
    carregando: 'Preparando o banco...',
    pronto: 'Banco pronto.',
    erro: 'Não foi possível abrir o banco.',
  };

  return (
    <View style={styles.container}>
      <Text>{mensagens[estado]}</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
