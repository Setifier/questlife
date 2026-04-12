import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../../src/constants/theme';

export default function LoginScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>QuestLife</Text>
      <Text style={styles.subtitle}>Login — à venir</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: Colors.gold,
    fontSize: 36,
    fontWeight: 'bold',
  },
  subtitle: {
    color: Colors.textSecondary,
    fontSize: 16,
    marginTop: 8,
  },
});
