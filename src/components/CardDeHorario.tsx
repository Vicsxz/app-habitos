import { Ionicons } from '@expo/vector-icons';
import { format } from 'date-fns';
import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useHorarioAtual } from '../hooks/useHorarioAtual';
import { useTema } from '../hooks/useTema';
import { ESPACOS, RAIOS, type Cores } from '../tema/tema';

/** Card com a hora de agora, em 24h, atualizada sozinha. */
export function CardDeHorario() {
  const { cores } = useTema();
  const estilos = useMemo(() => criarEstilos(cores), [cores]);
  const agora = useHorarioAtual();
  const hora = format(agora, 'HH:mm');

  return (
    <View style={estilos.card} accessible accessibilityLabel={`Agora são ${hora}`}>
      <Text style={estilos.hora}>{hora}</Text>
      <View style={estilos.icone}>
        <Ionicons name="time-outline" size={24} color={cores.destaqueTexto} />
      </View>
    </View>
  );
}

function criarEstilos(cores: Cores) {
  return StyleSheet.create({
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: ESPACOS.xl,
      backgroundColor: cores.card,
      borderRadius: RAIOS.card,
      borderWidth: 1,
      borderColor: cores.borda,
    },
    hora: {
      fontSize: 44,
      fontWeight: '500',
      color: cores.texto,
      // Números do mesmo tamanho: o relógio não "balança" quando os dígitos mudam.
      fontVariant: ['tabular-nums'],
    },
    icone: {
      width: 48,
      height: 48,
      borderRadius: RAIOS.pilula,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: cores.destaqueSuave,
    },
  });
}
