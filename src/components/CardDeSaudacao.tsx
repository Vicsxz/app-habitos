import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useTema } from '../hooks/useTema';
import { ESPACOS, RAIOS, type Cores } from '../tema/tema';

type Props = {
  /** Ex.: "Bom dia" */
  saudacao: string;
  /** Vazio se o usuário não definiu o nome */
  nome: string;
  /** Ex.: "seg, 7 de dez" */
  data: string;
};

/** Card de destaque do topo da tela Hoje: data, saudação e nome. */
export function CardDeSaudacao({ saudacao, nome, data }: Props) {
  const { cores } = useTema();
  const estilos = useMemo(() => criarEstilos(cores), [cores]);

  return (
    <View style={estilos.card}>
      <Text style={estilos.data}>{data}</Text>
      <Text style={estilos.titulo}>{nome ? `${saudacao},\n${nome}` : saudacao}</Text>
    </View>
  );
}

function criarEstilos(cores: Cores) {
  return StyleSheet.create({
    card: {
      padding: ESPACOS.xl,
      gap: ESPACOS.sm,
      backgroundColor: cores.destaque,
      borderRadius: RAIOS.card,
    },
    data: { fontSize: 15, color: cores.textoSobreDestaque },
    titulo: { fontSize: 30, fontWeight: '500', lineHeight: 36, color: cores.textoSobreDestaque },
  });
}
