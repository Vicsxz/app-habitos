import { Ionicons } from '@expo/vector-icons';
import { useNavigation, type StaticScreenProps } from '@react-navigation/native';
import { useEffect, useMemo, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { SeletorDiasDescanso } from '../components/SeletorDiasDescanso';
import { useTema } from '../hooks/useTema';
import { descansoRepository } from '../repositories/descansoRepository';
import { habitoRepository } from '../repositories/habitoRepository';
import { ESPACOS, RAIOS, type Cores } from '../tema/tema';
import type { DiaDaSemana } from '../types/habitos';
import { hoje } from '../utils/datas';

type Props = StaticScreenProps<{ habitoId?: number } | undefined>;

function mesmosDias(a: DiaDaSemana[], b: DiaDaSemana[]) {
  return a.length === b.length && a.every((dia) => b.includes(dia));
}

export function FormularioHabitoScreen({ route }: Props) {
  const navigation = useNavigation();
  const { cores } = useTema();
  const estilos = useMemo(() => criarEstilos(cores), [cores]);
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
    <ScrollView
      style={estilos.container}
      contentContainerStyle={estilos.conteudo}
      keyboardShouldPersistTaps="handled"
    >
      <View style={estilos.card}>
        <View style={estilos.cabecalho}>
          <Ionicons name="create-outline" size={20} color={cores.destaqueTexto} />
          <Text style={estilos.rotulo}>Nome</Text>
        </View>
        <TextInput
          style={estilos.campo}
          value={nome}
          onChangeText={setNome}
          placeholder="Ex.: Ler 20 minutos"
          placeholderTextColor={cores.textoSuave}
          accessibilityLabel="Nome do hábito"
        />
      </View>

      <View style={estilos.card}>
        <View style={estilos.cabecalho}>
          <Ionicons name="moon-outline" size={20} color={cores.destaqueTexto} />
          <Text style={estilos.rotulo}>Dias de descanso</Text>
        </View>
        <SeletorDiasDescanso selecionados={diasDescanso} aoAlternar={alternarDia} />
        {editando && (
          <View style={estilos.linhaDeNota}>
            <Ionicons name="information-circle-outline" size={18} color={cores.textoSuave} />
            <Text style={estilos.nota}>
              A mudança vale a partir de hoje. Os dias anteriores continuam como estavam.
            </Text>
          </View>
        )}
      </View>

      {erro && (
        <View style={estilos.linhaDeErro}>
          <Ionicons name="alert-circle-outline" size={18} color={cores.perigo} />
          <Text style={estilos.erro}>{erro}</Text>
        </View>
      )}

      <Pressable style={estilos.botao} onPress={salvar} accessibilityRole="button">
        <Ionicons name="checkmark" size={22} color={cores.textoSobreDestaque} />
        <Text style={estilos.textoBotao}>Salvar</Text>
      </Pressable>

      {editando && (
        <Pressable
          style={estilos.botaoSecundario}
          onPress={confirmarArquivamento}
          accessibilityRole="button"
        >
          <Ionicons name="archive-outline" size={20} color={cores.textoSecundario} />
          <Text style={estilos.textoSecundario}>Arquivar hábito</Text>
        </Pressable>
      )}
    </ScrollView>
  );
}

function criarEstilos(cores: Cores) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: cores.fundo },
    conteudo: { padding: ESPACOS.xl, gap: ESPACOS.lg },
    card: {
      padding: ESPACOS.xl,
      gap: ESPACOS.lg,
      backgroundColor: cores.card,
      borderRadius: RAIOS.card,
      borderWidth: 1,
      borderColor: cores.borda,
    },
    cabecalho: { flexDirection: 'row', alignItems: 'center', gap: ESPACOS.sm },
    rotulo: { fontSize: 16, fontWeight: '600', color: cores.texto },
    campo: {
      borderWidth: 1,
      borderColor: cores.borda,
      borderRadius: RAIOS.medio,
      padding: ESPACOS.md,
      fontSize: 16,
      color: cores.texto,
      backgroundColor: cores.fundo,
    },
    linhaDeNota: { flexDirection: 'row', alignItems: 'flex-start', gap: ESPACOS.sm },
    nota: { flex: 1, fontSize: 13, color: cores.textoSuave },
    linhaDeErro: { flexDirection: 'row', alignItems: 'center', gap: ESPACOS.sm },
    erro: { flex: 1, color: cores.perigo },
    botao: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: ESPACOS.sm,
      padding: 14,
      backgroundColor: cores.destaque,
      borderRadius: RAIOS.pilula,
    },
    textoBotao: { fontSize: 16, fontWeight: '600', color: cores.textoSobreDestaque },
    botaoSecundario: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: ESPACOS.sm,
      padding: 14,
      borderRadius: RAIOS.pilula,
      borderWidth: 1,
      borderColor: cores.borda,
    },
    textoSecundario: { fontSize: 16, color: cores.textoSecundario },
  });
}
