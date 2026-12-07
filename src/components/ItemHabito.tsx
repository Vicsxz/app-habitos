import { Ionicons } from '@expo/vector-icons';
import { useMemo } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

import { useTema } from '../hooks/useTema';
import { ESPACOS, RAIOS, type Cores } from '../tema/tema';

type Props = {
  nome: string;
  feito: boolean;
  aoAlternar: () => void;
  aoPressionarLongo?: () => void;
};

export function ItemHabito({ nome, feito, aoAlternar, aoPressionarLongo }: Props) {
  const { cores } = useTema();
  const estilos = useMemo(() => criarEstilos(cores), [cores]);

  return (
    <Pressable
      style={estilos.card}
      onPress={aoAlternar}
      onLongPress={aoPressionarLongo}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: feito }}
      accessibilityLabel={nome}
    >
      <Text style={[estilos.nome, feito && estilos.nomeFeito]} numberOfLines={2}>
        {nome}
      </Text>
      <Ionicons
        name={feito ? 'checkmark-circle' : 'ellipse-outline'}
        size={32}
        color={feito ? cores.destaqueTexto : cores.iconeInativo}
      />
    </Pressable>
  );
}

function criarEstilos(cores: Cores) {
  return StyleSheet.create({
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: ESPACOS.lg,
      paddingVertical: 20,
      paddingHorizontal: ESPACOS.xl,
      backgroundColor: cores.card,
      borderRadius: RAIOS.card,
      borderWidth: 1,
      borderColor: cores.borda,
    },
    nome: { flex: 1, fontSize: 18, color: cores.texto },
    nomeFeito: { color: cores.textoSuave },
  });
}
