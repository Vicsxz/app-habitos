import { useNavigation } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { configuracoesRepository } from '../repositories/configuracoesRepository';

export function AjustesScreen() {
  const navigation = useNavigation();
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
    <View style={styles.container}>
      <Text style={styles.rotulo}>Seu nome (opcional)</Text>
      <TextInput
        style={styles.campo}
        value={nome}
        onChangeText={aoDigitar}
        placeholder="Como você quer ser chamado?"
      />
      <Text style={styles.nota}>
        Fica guardado só neste celular e aparece na saudação da tela Hoje.
      </Text>

      {erro && <Text style={styles.erro}>{erro}</Text>}
      {salvo && <Text style={styles.confirmacao}>Salvo.</Text>}

      <Pressable style={styles.botao} onPress={salvar} accessibilityRole="button">
        <Text style={styles.textoBotao}>Salvar</Text>
      </Pressable>

      <Pressable
        style={styles.botaoSecundario}
        onPress={() => navigation.navigate('Arquivados')}
        accessibilityRole="button"
      >
        <Text style={styles.textoBotaoSecundario}>Hábitos arquivados</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, gap: 12, backgroundColor: '#FFFFFF' },
  rotulo: { fontSize: 16, fontWeight: '600' },
  campo: {
    borderWidth: 1,
    borderColor: '#9AA5B1',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  nota: { fontSize: 13, color: '#7B8794' },
  erro: { color: '#B23A48' },
  confirmacao: { color: '#2F7D5B' },
  botao: {
    marginTop: 16,
    backgroundColor: '#4F7CAC',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
  },
  textoBotao: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  botaoSecundario: {
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#4F7CAC',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
  },
  textoBotaoSecundario: { color: '#4F7CAC', fontSize: 16, fontWeight: '600' },
});
