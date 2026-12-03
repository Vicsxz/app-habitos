import { useNavigation, type StaticScreenProps } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { SeletorDiasDescanso } from '../components/SeletorDiasDescanso';
import { descansoRepository } from '../repositories/descansoRepository';
import { habitoRepository } from '../repositories/habitoRepository';
import type { DiaDaSemana } from '../types/habitos';
import { hoje } from '../utils/datas';

type Props = StaticScreenProps<{ habitoId?: number } | undefined>;

function mesmosDias(a: DiaDaSemana[], b: DiaDaSemana[]) {
  return a.length === b.length && a.every((dia) => b.includes(dia));
}

export function FormularioHabitoScreen({ route }: Props) {
  const navigation = useNavigation();
  const habitoId = route.params?.habitoId;
  const editando = habitoId !== undefined;

  const [nome, setNome] = useState('');
  const [diasDescanso, setDiasDescanso] = useState<DiaDaSemana[]>([]);
  const [diasOriginais, setDiasOriginais] = useState<DiaDaSemana[]>([]);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    navigation.setOptions({ title: editando ? 'Editar hábito' : 'Novo hábito' });
  }, [navigation, editando]);

  useEffect(() => {
    if (habitoId === undefined) return;

    async function carregar(id: number) {
      const habito = await habitoRepository.buscarPorId(id);
      if (!habito) return;
      const regra = await descansoRepository.buscarVigente(id, hoje());
      const dias = regra?.dias ?? [];
      setNome(habito.nome);
      setDiasDescanso(dias);
      setDiasOriginais(dias);
    }

    carregar(habitoId).catch((e) => console.error('Falha ao carregar o hábito:', e));
  }, [habitoId]);

  function alternarDia(dia: DiaDaSemana) {
    setDiasDescanso((atuais) =>
      atuais.includes(dia) ? atuais.filter((d) => d !== dia) : [...atuais, dia],
    );
  }

  async function salvar() {
    try {
      if (habitoId === undefined) {
        await habitoRepository.criar({ nome, diasDescanso }, hoje());
      } else {
        await habitoRepository.renomear(habitoId, nome);
        if (!mesmosDias(diasDescanso, diasOriginais)) {
          await descansoRepository.definir(habitoId, diasDescanso, hoje());
        }
      }
      navigation.goBack();
    } catch (e) {
      setErro(e instanceof Error ? e.message : 'Não foi possível salvar o hábito.');
    }
  }

  async function arquivar(id: number) {
    try {
      await habitoRepository.arquivar(id, hoje());
      navigation.goBack();
    } catch (e) {
      setErro(e instanceof Error ? e.message : 'Não foi possível arquivar o hábito.');
    }
  }

  function confirmarArquivamento() {
    if (habitoId === undefined) return;
    Alert.alert('Arquivar hábito?', 'Ele sai da lista, mas o histórico fica guardado.', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Arquivar', onPress: () => arquivar(habitoId) },
    ]);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.rotulo}>Nome</Text>
      <TextInput
        style={styles.campo}
        value={nome}
        onChangeText={setNome}
        placeholder="Ex.: Ler 20 minutos"
      />

      <Text style={styles.rotulo}>Dias de descanso</Text>
      <SeletorDiasDescanso selecionados={diasDescanso} aoAlternar={alternarDia} />
      {editando && (
        <Text style={styles.nota}>
          A mudança vale a partir de hoje. Os dias anteriores continuam como estavam.
        </Text>
      )}

      {erro && <Text style={styles.erro}>{erro}</Text>}

      <Pressable style={styles.botao} onPress={salvar} accessibilityRole="button">
        <Text style={styles.textoBotao}>Salvar</Text>
      </Pressable>

      {editando && (
        <Pressable
          style={styles.botaoSecundario}
          onPress={confirmarArquivamento}
          accessibilityRole="button"
        >
          <Text style={styles.textoSecundario}>Arquivar hábito</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, gap: 12, backgroundColor: '#FFFFFF' },
  rotulo: { fontSize: 16, fontWeight: '600', marginTop: 8 },
  campo: {
    borderWidth: 1,
    borderColor: '#9AA5B1',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  nota: { fontSize: 13, color: '#7B8794' },
  erro: { color: '#B23A48' },
  botao: {
    marginTop: 16,
    backgroundColor: '#4F7CAC',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
  },
  textoBotao: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  botaoSecundario: {
    borderWidth: 1,
    borderColor: '#9AA5B1',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
  },
  textoSecundario: { color: '#52606D', fontSize: 16 },
});
