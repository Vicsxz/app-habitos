import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { SeletorDiasDescanso } from '../components/SeletorDiasDescanso';
import { habitoRepository } from '../repositories/habitoRepository';
import type { DiaDaSemana } from '../types/habitos';
import { hoje } from '../utils/datas';

export function FormularioHabitoScreen() {
  const navigation = useNavigation();
  const [nome, setNome] = useState('');
  const [diasDescanso, setDiasDescanso] = useState<DiaDaSemana[]>([]);
  const [erro, setErro] = useState<string | null>(null);

  function alternarDia(dia: DiaDaSemana) {
    setDiasDescanso((atuais) =>
      atuais.includes(dia) ? atuais.filter((d) => d !== dia) : [...atuais, dia],
    );
  }

  async function salvar() {
    try {
      await habitoRepository.criar({ nome, diasDescanso }, hoje());
      navigation.goBack();
    } catch (e) {
      setErro(e instanceof Error ? e.message : 'Não foi possível salvar o hábito.');
    }
    console.log('Ativos:', await habitoRepository.listarAtivos());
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

      {erro && <Text style={styles.erro}>{erro}</Text>}

      <Pressable style={styles.botao} onPress={salvar} accessibilityRole="button">
        <Text style={styles.textoBotao}>Salvar</Text>
      </Pressable>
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
  erro: { color: '#B23A48' },
  botao: {
    marginTop: 16,
    backgroundColor: '#4F7CAC',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
  },
  textoBotao: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
});
