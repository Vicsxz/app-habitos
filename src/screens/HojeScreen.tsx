import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CardDeHorario } from '../components/CardDeHorario';
import { CardDeSaudacao } from '../components/CardDeSaudacao';
import { ItemHabito } from '../components/ItemHabito';
import { useHabitosDeHoje } from '../hooks/useHabitosDeHoje';
import { useNomeDoUsuario } from '../hooks/useNomeDoUsuario';
import { useTema } from '../hooks/useTema';
import { ESPACOS, RAIOS, type Cores } from '../tema/tema';
import { saudacao } from '../utils/saudacao';

export function HojeScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { cores } = useTema();
  const estilos = useMemo(() => criarEstilos(cores), [cores]);
  const { ativos, emDescanso, carregando, alternar } = useHabitosDeHoje();
  const nome = useNomeDoUsuario();

  const dataDeHoje = format(new Date(), "EEE, d 'de' MMM", { locale: ptBR });
  const vazio = !carregando && ativos.length === 0 && emDescanso.length === 0;

  function editar(id: number) {
    navigation.navigate('FormularioHabito', { habitoId: id });
  }

  return (
    <View style={estilos.container}>
      <ScrollView
        contentContainerStyle={[estilos.conteudo, { paddingTop: insets.top + ESPACOS.lg }]}
      >
        <CardDeSaudacao saudacao={saudacao()} nome={nome} data={dataDeHoje} />
        <CardDeHorario />

        <View style={estilos.lista}>
          {vazio && (
            <View style={estilos.vazio}>
              <View style={estilos.iconeDoVazio}>
                <Ionicons name="leaf-outline" size={32} color={cores.destaqueTexto} />
              </View>
              <Text style={estilos.textoDoVazio}>
                Nenhum hábito ainda. Toque em + para criar o primeiro.
              </Text>
            </View>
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
        </View>

        {emDescanso.length > 0 && (
          <View style={estilos.secao}>
            <View style={estilos.cabecalhoDaSecao}>
              <Ionicons name="moon-outline" size={16} color={cores.textoSuave} />
              <Text style={estilos.tituloDaSecao}>Em descanso hoje</Text>
            </View>
            {emDescanso.map((habito) => (
              <Pressable
                key={habito.id}
                style={estilos.cardDeDescanso}
                onLongPress={() => editar(habito.id)}
                accessibilityLabel={`${habito.nome}, em descanso hoje`}
              >
                <Text style={estilos.nomeEmDescanso}>{habito.nome}</Text>
              </Pressable>
            ))}
          </View>
        )}
      </ScrollView>

      <Pressable
        style={estilos.botaoNovo}
        onPress={() => navigation.navigate('FormularioHabito')}
        accessibilityRole="button"
        accessibilityLabel="Novo hábito"
      >
        <Ionicons name="add" size={32} color={cores.textoSobreDestaque} />
      </Pressable>
    </View>
  );
}

function criarEstilos(cores: Cores) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: cores.fundo },
    conteudo: { paddingHorizontal: ESPACOS.xl, paddingBottom: 120, gap: ESPACOS.lg },
    lista: { gap: ESPACOS.lg, marginTop: ESPACOS.sm },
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
    secao: { marginTop: ESPACOS.sm, gap: ESPACOS.md },
    cabecalhoDaSecao: { flexDirection: 'row', alignItems: 'center', gap: ESPACOS.sm },
    tituloDaSecao: { fontSize: 14, fontWeight: '600', color: cores.textoSuave },
    cardDeDescanso: {
      paddingVertical: ESPACOS.lg,
      paddingHorizontal: ESPACOS.xl,
      borderRadius: RAIOS.card,
      borderWidth: 1,
      borderColor: cores.borda,
    },
    nomeEmDescanso: { fontSize: 16, color: cores.textoSuave },
    botaoNovo: {
      position: 'absolute',
      right: ESPACOS.xl,
      bottom: ESPACOS.xl,
      width: 56,
      height: 56,
      borderRadius: RAIOS.pilula,
      backgroundColor: cores.destaque,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
}
