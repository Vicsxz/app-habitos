import { StyleSheet, Text, View } from 'react-native';

export function FormularioHabitoScreen() {
  return (
    <View style={styles.container}>
      <Text>Formulário de hábito</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
