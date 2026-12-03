import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { DiaDaSemana } from '../types/habitos';

const DIAS: { valor: DiaDaSemana; letra: string; nome: string }[] = [
  { valor: 0, letra: 'D', nome: 'domingo' },
  { valor: 1, letra: 'S', nome: 'segunda' },
  { valor: 2, letra: 'T', nome: 'terça' },
  { valor: 3, letra: 'Q', nome: 'quarta' },
  { valor: 4, letra: 'Q', nome: 'quinta' },
  { valor: 5, letra: 'S', nome: 'sexta' },
  { valor: 6, letra: 'S', nome: 'sábado' },
];

type Props = {
  selecionados: DiaDaSemana[];
  aoAlternar: (dia: DiaDaSemana) => void;
};

export function SeletorDiasDescanso({ selecionados, aoAlternar }: Props) {
  return (
    <View style={styles.linha}>
      {DIAS.map((dia) => {
        const ativo = selecionados.includes(dia.valor);
        return (
          <Pressable
            key={dia.valor}
            onPress={() => aoAlternar(dia.valor)}
            accessibilityRole="button"
            accessibilityLabel={dia.nome}
            accessibilityState={{ selected: ativo }}
            style={[styles.dia, ativo && styles.diaAtivo]}
          >
            <Text style={[styles.letra, ativo && styles.letraAtiva]}>{dia.letra}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  linha: { flexDirection: 'row', justifyContent: 'space-between' },
  dia: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#9AA5B1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  diaAtivo: { backgroundColor: '#4F7CAC', borderColor: '#4F7CAC' },
  letra: { color: '#3E4C59' },
  letraAtiva: { color: '#FFFFFF' },
});
