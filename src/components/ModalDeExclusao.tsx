import { Ionicons } from '@expo/vector-icons';
import { useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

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

/** Confirmação antes de apagar um hábito e todo o histórico dele para sempre. */
export function ModalDeExclusao({ nome, aoCancelar, aoConfirmar }: Props) {
  const { cores } = useTema();
  const estilos = useMemo(() => criarEstilos(cores), [cores]);
  const [digitado, setDigitado] = useState('');

  const liberado = normalizar(digitado) === normalizar(nome);

  return (
    <Modal transparent statusBarTranslucent animationType="fade" onRequestClose={aoCancelar}>
      {/* Centraliza o card e, com o teclado aberto, empurra ele para cima só o necessário. */}
      <KeyboardAvoidingView style={estilos.fundo} behavior="padding">
        <View style={estilos.card} accessibilityViewIsModal>
          <View style={estilos.icone}>
            <Ionicons name="trash-outline" size={24} color={cores.perigo} />
          </View>

          <View style={estilos.textos}>
            <Text style={estilos.titulo}>Excluir para sempre?</Text>
            <Text style={estilos.descricao}>
              {`“${nome}” e todo o histórico serão apagados. Isso não pode ser desfeito.`}
            </Text>
          </View>

          <TextInput
            style={estilos.campo}
            value={digitado}
            onChangeText={setDigitado}
            placeholder="Digite o nome para confirmar"
            placeholderTextColor={cores.textoSuave}
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="done"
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
                Excluir
              </Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

function criarEstilos(cores: Cores) {
  return StyleSheet.create({
    fundo: {
      flex: 1,
      justifyContent: 'center',
      paddingHorizontal: ESPACOS.xl,
      backgroundColor: 'rgba(0, 0, 0, 0.6)',
    },
    card: {
      padding: ESPACOS.xl,
      gap: ESPACOS.lg,
      backgroundColor: cores.card,
      borderRadius: RAIOS.card,
      borderWidth: 1,
      borderColor: cores.borda,
    },
    icone: {
      alignSelf: 'center',
      width: 48,
      height: 48,
      borderRadius: RAIOS.pilula,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: cores.perigoSuave,
    },
    textos: { gap: ESPACOS.sm },
    titulo: { fontSize: 20, fontWeight: '600', textAlign: 'center', color: cores.texto },
    descricao: { fontSize: 15, textAlign: 'center', color: cores.textoSecundario },
    campo: {
      borderWidth: 1,
      borderColor: cores.borda,
      borderRadius: RAIOS.medio,
      padding: ESPACOS.md,
      fontSize: 16,
      color: cores.texto,
      backgroundColor: cores.fundo,
    },
    acoes: { flexDirection: 'row', gap: ESPACOS.md },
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
      flex: 1,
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
