import { StyleSheet, Text, View } from 'react-native';

export function AjustesScreen() {
  return (
    <View style={styles.container}>
      <Text>Tela Ajustes</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
