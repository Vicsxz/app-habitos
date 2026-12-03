import { Pressable, StyleSheet, Text } from 'react-native';

type Props = {
  nome: string;
  feito: boolean;
  aoAlternar: () => void;
  aoPressionarLongo?: () => void;
};

export function ItemHabito({ nome, feito, aoAlternar, aoPressionarLongo }: Props) {
  return (
    <Pressable
      onPress={aoAlternar}
      onLongPress={aoPressionarLongo}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: feito }}
      style={styles.item}
    >
      <Text style={styles.caixa}>{feito ? '☑' : '☐'}</Text>
      <Text style={[styles.nome, feito && styles.nomeFeito]}>{nome}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  item: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14 },
  caixa: { fontSize: 24, color: '#4F7CAC' },
  nome: { fontSize: 18, color: '#1F2933' },
  nomeFeito: { color: '#7B8794' },
});
