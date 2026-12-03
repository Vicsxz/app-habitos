import { StyleSheet, Text, View } from 'react-native';

export function ProgressoScreen() {
  return (
    <View style={styles.container}>
      <Text>Tela Progresso</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
