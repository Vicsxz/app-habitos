import { Ionicons } from '@expo/vector-icons';
import { useMemo, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { useTema } from '../hooks/useTema';
import { ESPACOS, RAIOS, type Cores } from '../tema/tema';

type Props = {
  /** Nome do hábito a excluir: o usuário precisa digitá-lo para liberar o botão. */
  nome: string;
  aoCancelar: () => void;
  aoConfirmar: () => void;
};

function normalizar(texto: string): string {
  return texto.trim().toLowerCase();
}

/** Aviso forte antes de apagar um hábito e todo o histórico dele para sempre. */
export function ModalDeExclusao({ nome, aoCancelar, aoConfirmar }: Props) {
  const { cores } = useTema();
  const estilos = useMemo(() => criarEstilos(cores), [cores]);
  const [digitado, setDigitado] = useState('');

  const liberado = normalizar(digitado) === normalizar(nome);

  return (
    <Modal transparent statusBarTranslucent animationType="fade" onRequestClose={aoCancelar}>
      <View style={estilos.fundo}>
        <View style={estilos.card} accessibilityViewIsModal>
          <View style={estilos.icone}>
            <Ionicons name="warning" size={40} color={cores.perigo} />
          </View>

          <Text style={estilos.titulo}>Excluir para sempre?</Text>
          <Text style={estilos.texto}>
            {`“${nome}” e todo o histórico de marcações serão apagados.`}
          </Text>
          <Text style={estilos.aviso}>Isso não pode ser desfeito.</Text>

          <Text style={estilos.rotulo}>Para confirmar, digite o nome do hábito:</Text>
          <TextInput
            style={estilos.campo}
            value={digitado}
            onChangeText={setDigitado}
            placeholder="Nome do hábito"
            placeholderTextColor={cores.textoSuave}
            autoCapitalize="none"
            autoCorrect={false}
          />

          <View style={estilos.acoes}>
            <Pressable
              style={estilos.botaoCancelar}
              onPress={aoCancelar}
              accessibilityRole="button"
            >
              <Text style={estilos.textoCancelar}>Cancelar</Text>
            </Pressable>
            <Pressable
              style={[estilos.botaoExcluir, !liberado && estilos.botaoExcluirBloqueado]}
              onPress={aoConfirmar}
              disabled={!liberado}
              accessibilityRole="button"
              accessibilityState={{ disabled: !liberado }}
            >
              <Text style={[estilos.textoExcluir, !liberado && estilos.textoExcluirBloqueado]}>
                Excluir para sempre
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

function criarEstilos(cores: Cores) {
  return StyleSheet.create({
    fundo: {
      flex: 1,
      // Card no alto da tela: o teclado não cobre os botões.
      justifyContent: 'flex-start',
      paddingTop: 96,
      paddingHorizontal: ESPACOS.xl,
      backgroundColor: 'rgba(0, 0, 0, 0.65)',
    },
    card: {
      padding: ESPACOS.xl,
      gap: ESPACOS.md,
      backgroundColor: cores.card,
      borderRadius: RAIOS.card,
      borderWidth: 2,
      borderColor: cores.perigo,
    },
    icone: {
      alignSelf: 'center',
      width: 72,
      height: 72,
      borderRadius: RAIOS.pilula,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: cores.perigoSuave,
    },
    titulo: { fontSize: 22, fontWeight: '600', textAlign: 'center', color: cores.texto },
    texto: { fontSize: 16, textAlign: 'center', color: cores.textoSecundario },
    aviso: { fontSize: 16, fontWeight: '600', textAlign: 'center', color: cores.perigo },
    rotulo: { marginTop: ESPACOS.sm, fontSize: 14, color: cores.textoSecundario },
    campo: {
      borderWidth: 1,
      borderColor: cores.borda,
      borderRadius: RAIOS.medio,
      padding: ESPACOS.md,
      fontSize: 16,
      color: cores.texto,
      backgroundColor: cores.fundo,
    },
    acoes: { flexDirection: 'row', gap: ESPACOS.md, marginTop: ESPACOS.sm },
    botaoCancelar: {
      flex: 1,
      padding: 14,
      alignItems: 'center',
      borderRadius: RAIOS.pilula,
      borderWidth: 1,
      borderColor: cores.borda,
    },
    textoCancelar: { fontSize: 15, fontWeight: '600', color: cores.texto },
    botaoExcluir: {
      flex: 1.4,
      padding: 14,
      alignItems: 'center',
      borderRadius: RAIOS.pilula,
      backgroundColor: cores.perigo,
    },
    botaoExcluirBloqueado: { backgroundColor: cores.perigoSuave },
    // "fundo" tem bom contraste sobre o vermelho nos dois modos (branco no escuro ficaria fraco).
    textoExcluir: { fontSize: 15, fontWeight: '600', color: cores.fundo },
    textoExcluirBloqueado: { color: cores.textoSuave },
  });
}
