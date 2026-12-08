import { Ionicons } from '@expo/vector-icons';
import { format, parseISO } from 'date-fns';
import { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { ModalDeExclusao } from '../components/ModalDeExclusao';
import { useHabitosArquivados } from '../hooks/useHabitosArquivados';
import { useTema } from '../hooks/useTema';
import { ESPACOS, RAIOS, type Cores } from '../tema/tema';
import type { Habito } from '../types/habitos';

export function ArquivadosScreen() {
  const { cores } = useTema();
  const estilos = useMemo(() => criarEstilos(cores), [cores]);
  const { arquivados, carregando, restaurar, excluir } = useHabitosArquivados();
  // Hábito esperando a confirmação no modal (nulo = modal fechado).
  const [paraExcluir, setParaExcluir] = useState<Habito | null>(null);

  async function aoRestaurar(habito: Habito) {
    try {
      await restaurar(habito.id);
    } catch (erro) {
      console.error('Falha ao restaurar o hábito:', erro);
      Alert.alert('Não foi possível restaurar', 'Tente de novo.');
    }
  }

  function confirmarExclusao() {
    const habito = paraExcluir;
    if (!habito) return;
    // Fecha o modal antes de excluir, para um segundo toque não repetir a ação.
    setParaExcluir(null);
    excluir(habito.id).catch((erro) => {
      console.error('Falha ao excluir o hábito:', erro);
      Alert.alert('Não foi possível excluir', 'Tente de novo.');
    });
  }

  function dataDoArquivamento(habito: Habito): string {
    return habito.arquivadoEm ? format(parseISO(habito.arquivadoEm), 'dd/MM/yyyy') : '';
  }

  if (carregando) {
    return (
      <View style={estilos.centro}>
        <ActivityIndicator color={cores.destaque} />
      </View>
    );
  }

  return (
    <>
      <FlatList
        style={estilos.lista}
        contentContainerStyle={estilos.conteudo}
        data={arquivados}
        keyExtractor={(habito) => String(habito.id)}
        ListEmptyComponent={
          <View style={estilos.vazio}>
            <View style={estilos.iconeDoVazio}>
              <Ionicons name="archive-outline" size={32} color={cores.destaqueTexto} />
            </View>
            <Text style={estilos.textoDoVazio}>Nenhum hábito arquivado.</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={estilos.card}>
            <View style={estilos.informacoes}>
              <Text style={estilos.nome} numberOfLines={2}>
                {item.nome}
              </Text>
              <View
                style={estilos.linhaDaData}
                accessible
                accessibilityLabel={`Arquivado em ${dataDoArquivamento(item)}`}
              >
                <Ionicons name="archive-outline" size={14} color={cores.textoSuave} />
                <Text style={estilos.data}>{dataDoArquivamento(item)}</Text>
              </View>
            </View>

            <Pressable
              style={estilos.botaoRestaurar}
              onPress={() => aoRestaurar(item)}
              accessibilityRole="button"
              accessibilityLabel={`Restaurar ${item.nome}`}
            >
              <Ionicons name="arrow-undo-outline" size={22} color={cores.destaqueTexto} />
            </Pressable>
            <Pressable
              style={estilos.botaoExcluir}
              onPress={() => setParaExcluir(item)}
              accessibilityRole="button"
              accessibilityLabel={`Excluir ${item.nome} para sempre`}
            >
              <Ionicons name="trash-outline" size={22} color={cores.perigo} />
            </Pressable>
          </View>
        )}
      />

      {paraExcluir && (
        <ModalDeExclusao
          nome={paraExcluir.nome}
          aoCancelar={() => setParaExcluir(null)}
          aoConfirmar={confirmarExclusao}
        />
      )}
    </>
  );
}

function criarEstilos(cores: Cores) {
  const botao = {
    width: 48,
    height: 48,
    borderRadius: RAIOS.pilula,
    alignItems: 'center',
    justifyContent: 'center',
  } as const;

  return StyleSheet.create({
    centro: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: cores.fundo,
    },
    lista: { flex: 1, backgroundColor: cores.fundo },
    conteudo: { padding: ESPACOS.xl, gap: ESPACOS.lg },
    vazio: { alignItems: 'center', gap: ESPACOS.lg, marginTop: ESPACOS.xl },
    iconeDoVazio: {
      width: 72,
      height: 72,
      borderRadius: RAIOS.pilula,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: cores.destaqueSuave,
    },
    textoDoVazio: { fontSize: 16, color: cores.textoSecundario, textAlign: 'center' },
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: ESPACOS.md,
      padding: ESPACOS.xl,
      backgroundColor: cores.card,
      borderRadius: RAIOS.card,
      borderWidth: 1,
      borderColor: cores.borda,
    },
    informacoes: { flex: 1, gap: ESPACOS.xs },
    nome: { fontSize: 18, color: cores.texto },
    linhaDaData: { flexDirection: 'row', alignItems: 'center', gap: ESPACOS.xs },
    data: { fontSize: 13, color: cores.textoSuave },
    botaoRestaurar: { ...botao, backgroundColor: cores.destaqueSuave },
    botaoExcluir: { ...botao, backgroundColor: cores.perigoSuave },
  });
}
