
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

type StatusViewProps = {
  loading?: boolean;
  message: string;
  onRetry?: () => void;
  retrying?: boolean;
};

export default function StatusView({
  loading = false,
  message,
  onRetry,
  retrying = false,
}: StatusViewProps) {
  return (
    <View style={styles.container}>
      {loading && (
        <ActivityIndicator size="large" color="#3157A4" />
      )}

      <Text style={styles.message}>{message}</Text>

      {onRetry && (
        <Pressable
          onPress={onRetry}
          disabled={retrying}
          style={styles.button}
        >
          <Text style={styles.buttonText}>
            {retrying ? 'Retrying...' : 'Retry'}
          </Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginVertical: 12,
  },
  message: {
    color: '#475467',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 12,
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#3157A4',
    paddingHorizontal: 22,
    paddingVertical: 10,
    borderRadius: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
