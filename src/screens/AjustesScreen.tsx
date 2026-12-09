import { Ionicons } from '@expo/vector-icons';
import { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { useNavigation } from '@react-navigation/native';
import { format, set } from 'date-fns';
import { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Switch, Text, TextInput, View } from 'react-native';

import { useLembrete } from '../hooks/useLembrete';
import { useTema } from '../hooks/useTema';
import { configuracoesRepository } from '../repositories/configuracoesRepository';
import { ESPACOS, RAIOS, type Cores, type PreferenciaDeTema } from '../tema/tema';

const OPCOES_DE_TEMA: { valor: PreferenciaDeTema; rotulo: string }[] = [
  { valor: 'automatico', rotulo: 'Automático' },
  { valor: 'claro', rotulo: 'Claro' },
  { valor: 'escuro', rotulo: 'Escuro' },
];

export function AjustesScreen() {
  const navigation = useNavigation();
  const { cores, preferencia, definirPreferencia } = useTema();
  const estilos = useMemo(() => criarEstilos(cores), [cores]);
  const { configuracao, ocupado, aviso, alternar, mudarHorario } = useLembrete();

  const [nome, setNome] = useState('');
  const [salvo, setSalvo] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    configuracoesRepository
      .obterNome()
      .then(setNome)
      .catch((e) => console.error('Falha ao carregar o nome:', e));
  }, []);

  function aoDigitar(texto: string) {
    setNome(texto);
    setSalvo(false);
  }

  async function salvar() {
    try {
      await configuracoesRepository.salvarNome(nome);
      setErro(null);
      setSalvo(true);
    } catch (e) {
      setSalvo(false);
      setErro(e instanceof Error ? e.message : 'Não foi possível salvar o nome.');
    }
  }

  const lembreteAtivo = configuracao?.ativo ?? false;
  const horarioDoLembrete = configuracao
    ? set(new Date(), {
        hours: configuracao.horario.hora,
        minutes: configuracao.horario.minuto,
        seconds: 0,
        milliseconds: 0,
      })
    : null;

  function escolherHorario() {
    if (!horarioDoLembrete) return;
    DateTimePickerAndroid.open({
      value: horarioDoLembrete,
      mode: 'time',
      is24Hour: true,
      onValueChange: (_evento, data) => {
        mudarHorario({ hora: data.getHours(), minuto: data.getMinutes() });
      },
    });
  }

  return (
    <View style={estilos.container}>
      <View style={estilos.card}>
        <Text style={estilos.rotulo}>Seu nome (opcional)</Text>
        <TextInput
          style={estilos.campo}
          value={nome}
          onChangeText={aoDigitar}
          placeholder="Como você quer ser chamado?"
          placeholderTextColor={cores.textoSuave}
        />
        <Text style={estilos.nota}>
          Fica guardado só neste celular e aparece na saudação da tela Hoje.
        </Text>

        {erro && <Text style={estilos.erro}>{erro}</Text>}
        {salvo && <Text style={estilos.confirmacao}>Salvo.</Text>}

        <Pressable style={estilos.botao} onPress={salvar} accessibilityRole="button">
          <Text style={estilos.textoBotao}>Salvar</Text>
        </Pressable>
      </View>

      <View style={estilos.card}>
        <Text style={estilos.rotulo}>Aparência</Text>
        <View style={estilos.linhaDeOpcoes}>
          {OPCOES_DE_TEMA.map((opcao) => {
            const selecionada = preferencia === opcao.valor;
            return (
              <Pressable
                key={opcao.valor}
                style={[estilos.opcao, selecionada && estilos.opcaoSelecionada]}
                onPress={() => definirPreferencia(opcao.valor)}
                accessibilityRole="button"
                accessibilityState={{ selected: selecionada }}
              >
                <Text style={[estilos.textoOpcao, selecionada && estilos.textoOpcaoSelecionada]}>
                  {opcao.rotulo}
                </Text>
              </Pressable>
            );
          })}
        </View>
        <Text style={estilos.nota}>Automático segue o modo claro ou escuro do celular.</Text>
      </View>

      <View style={estilos.card}>
        <View style={estilos.linhaDoLembrete}>
          <View style={estilos.textosDoLembrete}>
            <Text style={estilos.rotulo}>Lembrete diário</Text>
            <Text style={estilos.nota}>
              Um aviso por dia, só nos dias em que algum hábito não está de descanso.
            </Text>
          </View>
          <Switch
            value={lembreteAtivo}
            onValueChange={alternar}
            disabled={!configuracao || ocupado}
            trackColor={{ false: cores.borda, true: cores.destaque }}
            thumbColor={cores.textoSobreDestaque}
            accessibilityLabel="Lembrete diário"
          />
        </View>

        {lembreteAtivo && horarioDoLembrete && (
          <Pressable
            style={estilos.linhaDeHorario}
            onPress={escolherHorario}
            disabled={ocupado}
            accessibilityRole="button"
            accessibilityLabel={`Horário do lembrete: ${format(horarioDoLembrete, 'HH:mm')}. Toque para alterar`}
          >
            <Ionicons name="time-outline" size={20} color={cores.destaqueTexto} />
            <Text style={estilos.textoDoHorario}>Horário</Text>
            <Text style={estilos.valorDoHorario}>{format(horarioDoLembrete, 'HH:mm')}</Text>
          </Pressable>
        )}

        {aviso && <Text style={estilos.erro}>{aviso}</Text>}
      </View>

      <Pressable
        style={estilos.botaoSecundario}
        onPress={() => navigation.navigate('Arquivados')}
        accessibilityRole="button"
      >
        <Text style={estilos.textoBotaoSecundario}>Hábitos arquivados</Text>
      </Pressable>
    </View>
  );
}

function criarEstilos(cores: Cores) {
  return StyleSheet.create({
    container: { flex: 1, padding: ESPACOS.xl, gap: ESPACOS.lg, backgroundColor: cores.fundo },
    card: {
      padding: ESPACOS.lg,
      gap: ESPACOS.md,
      backgroundColor: cores.card,
      borderRadius: RAIOS.card,
      borderWidth: 1,
      borderColor: cores.borda,
    },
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
    nota: { fontSize: 13, color: cores.textoSuave },
    erro: { color: cores.perigo },
    confirmacao: { color: cores.destaqueTexto },
    botao: {
      backgroundColor: cores.destaque,
      borderRadius: RAIOS.pilula,
      padding: 14,
      alignItems: 'center',
    },
    textoBotao: { color: cores.textoSobreDestaque, fontSize: 16, fontWeight: '600' },
    linhaDeOpcoes: { flexDirection: 'row', gap: ESPACOS.sm },
    opcao: {
      flex: 1,
      paddingVertical: ESPACOS.md,
      alignItems: 'center',
      borderRadius: RAIOS.pilula,
      borderWidth: 1,
      borderColor: cores.borda,
      backgroundColor: cores.fundo,
    },
    opcaoSelecionada: { backgroundColor: cores.destaque, borderColor: cores.destaque },
    textoOpcao: { fontSize: 14, fontWeight: '600', color: cores.textoSecundario },
    textoOpcaoSelecionada: { color: cores.textoSobreDestaque },
    linhaDoLembrete: { flexDirection: 'row', alignItems: 'center', gap: ESPACOS.md },
    textosDoLembrete: { flex: 1, gap: ESPACOS.xs },
    linhaDeHorario: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: ESPACOS.sm,
      padding: ESPACOS.md,
      borderWidth: 1,
      borderColor: cores.borda,
      borderRadius: RAIOS.medio,
      backgroundColor: cores.fundo,
    },
    textoDoHorario: { flex: 1, fontSize: 15, color: cores.textoSecundario },
    valorDoHorario: { fontSize: 16, fontWeight: '600', color: cores.destaqueTexto },
    botaoSecundario: {
      borderWidth: 1,
      borderColor: cores.destaqueTexto,
      borderRadius: RAIOS.pilula,
      padding: 14,
      alignItems: 'center',
    },
    textoBotaoSecundario: { color: cores.destaqueTexto, fontSize: 16, fontWeight: '600' },
  });
}
