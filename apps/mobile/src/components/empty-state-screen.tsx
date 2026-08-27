import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type EmptyStateScreenProps = {
  title: string;
  description: string;
  emptyMessage: string;
};

export function EmptyStateScreen({title, description, emptyMessage,}: EmptyStateScreenProps) {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.content}>
        <Text accessibilityRole="header" style={styles.title}>
          {title}
        </Text>

        <Text style={styles.description}>{description}</Text>

        <View
          accessible
          accessibilityLabel={emptyMessage}
          style={styles.emptyState}
        >
          <Text style={styles.emptyText}>{emptyMessage}</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  content: {
    flex: 1,
    padding: 24,
    gap: 16,
  },
  title: {
    color: '#111827',
    fontSize: 28,
    fontWeight: '700',
  },
  description: {
    color: '#4b5563',
    fontSize: 16,
    lineHeight: 24,
  },
  emptyState: {
    marginTop: 16,
    padding: 24,
    borderRadius: 16,
    backgroundColor: '#f3f4f6',
  },
  emptyText: {
    color: '#374151',
    fontSize: 16,
    textAlign: 'center',
  },
});