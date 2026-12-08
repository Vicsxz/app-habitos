import { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useTema } from '../hooks/useTema';
import { RAIOS, type Cores } from '../tema/tema';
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
  const { cores } = useTema();
  const estilos = useMemo(() => criarEstilos(cores), [cores]);

  return (
    <View style={estilos.linha}>
      {DIAS.map((dia) => {
        const ativo = selecionados.includes(dia.valor);
        return (
          <Pressable
            key={dia.valor}
            onPress={() => aoAlternar(dia.valor)}
            accessibilityRole="button"
            accessibilityLabel={dia.nome}
            accessibilityState={{ selected: ativo }}
            style={[estilos.dia, ativo && estilos.diaAtivo]}
          >
            <Text style={[estilos.letra, ativo && estilos.letraAtiva]}>{dia.letra}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function criarEstilos(cores: Cores) {
  return StyleSheet.create({
    linha: { flexDirection: 'row', justifyContent: 'space-between' },
    dia: {
      width: 40,
      height: 40,
      borderRadius: RAIOS.pilula,
      borderWidth: 1,
      borderColor: cores.borda,
      alignItems: 'center',
      justifyContent: 'center',
    },
    diaAtivo: { backgroundColor: cores.destaque, borderColor: cores.destaque },
    letra: { fontWeight: '500', color: cores.textoSecundario },
    letraAtiva: { color: cores.textoSobreDestaque },
  });
}
