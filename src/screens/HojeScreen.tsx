import { useNavigation } from '@react-navigation/native';
import { Button, StyleSheet, Text, View } from 'react-native';

export function HojeScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text>Tela Hoje</Text>
      <Button title="Novo hábito" onPress={() => navigation.navigate('FormularioHabito')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
