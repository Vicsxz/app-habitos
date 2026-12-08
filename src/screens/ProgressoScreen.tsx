import { Ionicons } from '@expo/vector-icons';
import { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { ResumoDeConstancia } from '../components/ResumoDeConstancia';
import { useProgresso } from '../hooks/useProgresso';
import { useTema } from '../hooks/useTema';
import { ESPACOS, RAIOS, type Cores } from '../tema/tema';

export function ProgressoScreen() {
  const { cores } = useTema();
  const estilos = useMemo(() => criarEstilos(cores), [cores]);
  const { constancias, mensais, carregando, alternarDia } = useProgresso();
  const vazio = !carregando && constancias.length === 0;

  return (
    <ScrollView style={estilos.container} contentContainerStyle={estilos.conteudo}>
      {constancias.length > 0 && (
        <View style={estilos.dica}>
          <Ionicons name="information-circle-outline" size={18} color={cores.textoSuave} />
          <Text style={estilos.textoDaDica}>
            Toque num dia para corrigir e no nome para ver o mês.
          </Text>
        </View>
      )}

      {vazio && (
        <View style={estilos.vazio}>
          <View style={estilos.iconeDoVazio}>
            <Ionicons name="stats-chart-outline" size={32} color={cores.destaqueTexto} />
          </View>
          <Text style={estilos.textoDoVazio}>
            Quando você criar e marcar hábitos, o seu progresso aparece aqui.
          </Text>
        </View>
      )}

      {constancias.map((constancia) => (
        <ResumoDeConstancia
          key={constancia.habito.id}
          constancia={constancia}
          mensal={mensais[constancia.habito.id]}
          aoAlternarDia={(dia) => alternarDia(constancia.habito.id, dia)}
        />
      ))}
    </ScrollView>
  );
}

function criarEstilos(cores: Cores) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: cores.fundo },
    conteudo: { padding: ESPACOS.xl, gap: ESPACOS.lg },
    dica: { flexDirection: 'row', alignItems: 'center', gap: ESPACOS.sm },
    textoDaDica: { flex: 1, fontSize: 13, color: cores.textoSuave },
    vazio: { alignItems: 'center', gap: ESPACOS.lg, marginTop: ESPACOS.xl },
    iconeDoVazio: {
      width: 72,
      height: 72,
      borderRadius: RAIOS.pilula,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: cores.destaqueSuave,
    },
    textoDoVazio: { fontSize: 16, color: cores.textoSecundario, textAlign: 'center' },
  });
}
