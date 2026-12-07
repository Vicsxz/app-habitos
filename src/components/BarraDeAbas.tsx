import { Ionicons } from '@expo/vector-icons';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useMemo, type ComponentProps } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTema } from '../hooks/useTema';
import { ESPACOS, RAIOS, type Cores } from '../tema/tema';

type NomeDoIcone = ComponentProps<typeof Ionicons>['name'];

// Ícone de cada aba: contorno quando inativa, preenchido quando ativa.
const ICONES: Record<string, { inativo: NomeDoIcone; ativo: NomeDoIcone }> = {
  Hoje: { inativo: 'checkmark-circle-outline', ativo: 'checkmark-circle' },
  Progresso: { inativo: 'stats-chart-outline', ativo: 'stats-chart' },
  Ajustes: { inativo: 'settings-outline', ativo: 'settings' },
};

/** Barra de abas flutuante em formato de pílula, só com ícones. */
export function BarraDeAbas({ state, navigation }: BottomTabBarProps) {
  const { cores } = useTema();
  const estilos = useMemo(() => criarEstilos(cores), [cores]);
  const insets = useSafeAreaInsets();

  return (
    <View style={[estilos.area, { paddingBottom: Math.max(insets.bottom, ESPACOS.md) }]}>
      <View style={estilos.barra}>
        {state.routes.map((rota, indice) => {
          const ativa = state.index === indice;
          const icones = ICONES[rota.name];

          function aoTocar() {
            const evento = navigation.emit({
              type: 'tabPress',
              target: rota.key,
              canPreventDefault: true,
            });
            if (!ativa && !evento.defaultPrevented) {
              navigation.navigate(rota.name, rota.params);
            }
          }

          return (
            <Pressable
              key={rota.key}
              style={[estilos.item, ativa && estilos.itemAtivo]}
              onPress={aoTocar}
              accessibilityRole="button"
              accessibilityLabel={rota.name}
              accessibilityState={{ selected: ativa }}
            >
              <Ionicons
                name={ativa ? icones.ativo : icones.inativo}
                size={24}
                color={ativa ? cores.destaqueTexto : cores.iconeInativo}
              />
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function criarEstilos(cores: Cores) {
  return StyleSheet.create({
    // Área ao redor da barra: deixa o fundo da tela aparecer nas margens.
    area: {
      paddingHorizontal: ESPACOS.xl,
      paddingTop: ESPACOS.sm,
      backgroundColor: cores.fundo,
    },
    barra: {
      flexDirection: 'row',
      padding: ESPACOS.sm,
      gap: ESPACOS.sm,
      backgroundColor: cores.barra,
      borderRadius: RAIOS.pilula,
      borderWidth: 1,
      borderColor: cores.borda,
    },
    item: {
      flex: 1,
      height: 48,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: RAIOS.pilula,
    },
    itemAtivo: { backgroundColor: cores.destaqueSuave },
  });
}
