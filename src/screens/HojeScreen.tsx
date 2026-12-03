import { useNavigation } from '@react-navigation/native';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { useEffect } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { ItemHabito } from '../components/ItemHabito';
import { useHabitosDeHoje } from '../hooks/useHabitosDeHoje';
import { useNomeDoUsuario } from '../hooks/useNomeDoUsuario';
import { saudacao } from '../utils/saudacao';

export function HojeScreen() {
  const navigation = useNavigation();
  const { ativos, emDescanso, carregando, alternar } = useHabitosDeHoje();
  const nome = useNomeDoUsuario();

  const titulo = nome ? `${saudacao()}, ${nome}` : saudacao();
  const dataDeHoje = format(new Date(), "EEE, d 'de' MMM", { locale: ptBR });
  const vazio = !carregando && ativos.length === 0 && emDescanso.length === 0;

  useEffect(() => {
    navigation.setOptions({ headerTitle: titulo });
  }, [navigation, titulo]);

  function editar(id: number) {
    navigation.navigate('FormularioHabito', { habitoId: id });
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.conteudo}>
        <Text style={styles.data}>{dataDeHoje}</Text>

        {!carregando && !vazio && <Text style={styles.dica}>Segure um hábito para editar.</Text>}

        {vazio && (
          <Text style={styles.aviso}>
            Nenhum hábito por aqui ainda. Toque em + quando quiser criar o primeiro.
          </Text>
        )}

        {ativos.map((habito) => (
          <ItemHabito
            key={habito.id}
            nome={habito.nome}
            feito={habito.feito}
            aoAlternar={() => alternar(habito)}
            aoPressionarLongo={() => editar(habito.id)}
          />
        ))}

        {emDescanso.length > 0 && (
          <View style={styles.secao}>
            <Text style={styles.tituloSecao}>Em descanso hoje</Text>
            {emDescanso.map((habito) => (
              <Pressable key={habito.id} onLongPress={() => editar(habito.id)}>
                <Text style={styles.descanso}>· {habito.nome}</Text>
              </Pressable>
            ))}
          </View>
        )}
      </ScrollView>

      <Pressable
        style={styles.fab}
        onPress={() => navigation.navigate('FormularioHabito')}
        accessibilityRole="button"
        accessibilityLabel="Novo hábito"
      >
        <Text style={styles.textoFab}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  conteudo: { padding: 24, paddingBottom: 120 },
  data: { fontSize: 14, color: '#7B8794', marginBottom: 8 },
  dica: { fontSize: 13, color: '#9AA5B1', marginBottom: 8 },
  aviso: { fontSize: 16, color: '#52606D', marginTop: 16 },
  secao: { marginTop: 24 },
  tituloSecao: { fontSize: 14, fontWeight: '600', color: '#7B8794', marginBottom: 8 },
  descanso: { fontSize: 16, color: '#9AA5B1', paddingVertical: 4 },
  fab: {
    position: 'absolute',
    right: 24,
    bottom: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#4F7CAC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textoFab: { color: '#FFFFFF', fontSize: 32, lineHeight: 36 },
});
