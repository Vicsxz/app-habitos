import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import * as SystemUI from 'expo-system-ui';
import { useEffect, useMemo, useState } from 'react';
import { AppState, StyleSheet, Text, View } from 'react-native';

import { iniciarBanco } from './src/database';
import { useTema } from './src/hooks/useTema';
import { Navegacao } from './src/navigation/Navegacao';
import { sincronizarLembretes } from './src/notificacoes/sincronizador';
import { configuracoesRepository } from './src/repositories/configuracoesRepository';
import type { PreferenciaDeTema } from './src/tema/tema';
import { criarTemaDeNavegacao } from './src/tema/temaDeNavegacao';
import { TemaProvider } from './src/tema/TemaProvider';

// Mantém a splash nativa na tela até o banco e o tema carregarem.
SplashScreen.preventAutoHideAsync().catch((erro) =>
  console.error('Falha ao segurar a splash:', erro),
);

type Estado = 'carregando' | 'pronto' | 'erro';

function Conteudo() {
  const { nome, cores } = useTema();
  const temaDeNavegacao = useMemo(() => criarTemaDeNavegacao(nome, cores), [nome, cores]);

  // Pinta o fundo da janela do Android com a cor do tema. Sem isso, o branco padrão
  // aparece por um instante atrás das telas durante as transições (o "clarão" no escuro).
  useEffect(() => {
    SystemUI.setBackgroundColorAsync(cores.fundo).catch((erro) =>
      console.error('Falha ao pintar o fundo da janela:', erro),
    );
  }, [cores.fundo]);

  return (
    <>
      <Navegacao theme={temaDeNavegacao} />
      <StatusBar style={nome === 'escuro' ? 'light' : 'dark'} />
    </>
  );
}

export default function App() {
  const [estado, setEstado] = useState<Estado>('carregando');
  const [preferenciaInicial, setPreferenciaInicial] = useState<PreferenciaDeTema>('automatico');

  useEffect(() => {
    // O banco e a preferência de tema carregam juntos; o app só aparece quando os dois terminam.
    Promise.all([iniciarBanco(), configuracoesRepository.obterTema()])
      .then(([, preferencia]) => {
        setPreferenciaInicial(preferencia);
        setEstado('pronto');
      })
      .catch((erro) => {
        console.error('Falha ao iniciar o app:', erro);
        setEstado('erro');
      });
  }, []);

  // Esconde a splash quando o carregamento termina, com sucesso ou com erro.
  useEffect(() => {
    if (estado === 'carregando') return;
    SplashScreen.hideAsync().catch((erro) => console.error('Falha ao esconder a splash:', erro));
  }, [estado]);

  // Com o banco pronto, renova a janela de lembretes ao abrir o app e sempre que ele
  // volta do segundo plano. Assim os 30 dias de lembretes nunca acabam para quem usa o app.
  useEffect(() => {
    if (estado !== 'pronto') return;

    const sincronizar = () => {
      sincronizarLembretes().catch((erro) =>
        console.error('Falha ao sincronizar os lembretes:', erro),
      );
    };

    sincronizar();
    const assinatura = AppState.addEventListener('change', (novoEstado) => {
      if (novoEstado === 'active') sincronizar();
    });

    return () => assinatura.remove();
  }, [estado]);

  // Enquanto carrega, a splash nativa continua na tela; não há nada para desenhar.
  if (estado === 'carregando') return null;

  if (estado === 'erro') {
    return (
      <View style={styles.container}>
        <Text>Não foi possível abrir o banco.</Text>
        <StatusBar style="auto" />
      </View>
    );
  }

  return (
    <TemaProvider preferenciaInicial={preferenciaInicial}>
      <Conteudo />
    </TemaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
