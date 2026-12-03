import { ScrollView, StyleSheet, Text } from 'react-native';

import { ResumoDeConstancia } from '../components/ResumoDeConstancia';
import { useProgresso } from '../hooks/useProgresso';

export function ProgressoScreen() {
  const { constancias, carregando } = useProgresso();
  const vazio = !carregando && constancias.length === 0;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.conteudo}>
      <Text style={styles.subtitulo}>Últimos 7 dias, sem contar os dias de descanso.</Text>

      {vazio && (
        <Text style={styles.aviso}>
          Quando você criar e marcar hábitos, o seu progresso aparece aqui.
        </Text>
      )}

      {constancias.map((constancia) => (
        <ResumoDeConstancia key={constancia.habito.id} constancia={constancia} />
      ))}

      {constancias.length > 0 && (
        <Text style={styles.legenda}>● feito ○ em aberto ◌ hoje · descanso</Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  conteudo: { padding: 24, paddingBottom: 48 },
  subtitulo: { fontSize: 14, color: '#7B8794', marginBottom: 8 },
  aviso: { fontSize: 16, color: '#52606D', marginTop: 16 },
  legenda: { fontSize: 13, color: '#9AA5B1', marginTop: 24 },
});
