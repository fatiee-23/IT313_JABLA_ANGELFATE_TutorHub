
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>TutorHub</Text>
      <Text style={styles.subtitle}>Learn together. Grow together.</Text>
      <ActivityIndicator size="large" color="#3157A4" />
      <Text style={styles.loading}>Loading your account...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F7FB',
    padding: 24,
  },
  logo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#3157A4',
  },
  subtitle: {
    color: '#667085',
    marginTop: 6,
    marginBottom: 32,
  },
  loading: {
    color: '#667085',
    marginTop: 12,
  },
});
