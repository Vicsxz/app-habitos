import { format, parseISO } from 'date-fns';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import { useHabitosArquivados } from '../hooks/useHabitosArquivados';
import type { Habito } from '../types/habitos';

export function ArquivadosScreen() {
  const { arquivados, carregando, restaurar, excluir } = useHabitosArquivados();

  async function aoRestaurar(habito: Habito) {
    try {
      await restaurar(habito.id);
    } catch (erro) {
      console.error('Falha ao restaurar o hábito:', erro);
      Alert.alert('Não foi possível restaurar', 'Tente de novo.');
    }
  }

  function aoExcluir(habito: Habito) {
    Alert.alert(
      'Excluir para sempre?',
      `"${habito.nome}" e todo o histórico de marcações serão apagados. Isso NÃO pode ser desfeito.`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir para sempre',
          style: 'destructive',
          onPress: () => {
            excluir(habito.id).catch((erro) => {
              console.error('Falha ao excluir o hábito:', erro);
              Alert.alert('Não foi possível excluir', 'Tente de novo.');
            });
          },
        },
      ],
    );
  }

  function textoDaData(habito: Habito): string {
    if (!habito.arquivadoEm) return '';
    return `Arquivado em ${format(parseISO(habito.arquivadoEm), 'dd/MM/yyyy')}`;
  }

  if (carregando) {
    return (
      <View style={styles.centro}>
        <Text>Carregando...</Text>
      </View>
    );
  }

  return (
    <FlatList
      style={styles.lista}
      contentContainerStyle={styles.conteudo}
      data={arquivados}
      keyExtractor={(habito) => String(habito.id)}
      ListEmptyComponent={<Text style={styles.vazio}>Nenhum hábito arquivado.</Text>}
      renderItem={({ item }) => (
        <View style={styles.item}>
          <Text style={styles.nome}>{item.nome}</Text>
          <Text style={styles.data}>{textoDaData(item)}</Text>
          <View style={styles.acoes}>
            <Pressable
              style={styles.botaoRestaurar}
              onPress={() => aoRestaurar(item)}
              accessibilityRole="button"
            >
              <Text style={styles.textoBotao}>Restaurar</Text>
            </Pressable>
            <Pressable
              style={styles.botaoExcluir}
              onPress={() => aoExcluir(item)}
              accessibilityRole="button"
            >
              <Text style={styles.textoBotao}>Excluir</Text>
            </Pressable>
          </View>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  centro: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  lista: { flex: 1, backgroundColor: '#FFFFFF' },
  conteudo: { padding: 24, gap: 12 },
  vazio: { color: '#7B8794', textAlign: 'center', marginTop: 24 },
  item: {
    borderWidth: 1,
    borderColor: '#D9E2EC',
    borderRadius: 8,
    padding: 16,
    gap: 6,
  },
  nome: { fontSize: 16, fontWeight: '600' },
  data: { fontSize: 13, color: '#7B8794' },
  acoes: { flexDirection: 'row', gap: 12, marginTop: 8 },
  botaoRestaurar: {
    flex: 1,
    backgroundColor: '#4F7CAC',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  botaoExcluir: {
    flex: 1,
    backgroundColor: '#B23A48',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  textoBotao: { color: '#FFFFFF', fontSize: 15, fontWeight: '600' },
});
