import { useNavigation } from '@react-navigation/native';
import { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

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
