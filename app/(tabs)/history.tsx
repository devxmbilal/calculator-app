import { useColorScheme } from '@/hooks/use-color-scheme';
import * as Haptics from 'expo-haptics';
import React, { useState } from 'react';
import { Platform, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useCalculator } from '@/contexts/calculator-context';
import { useRouter } from 'expo-router';

export default function HistoryScreen() {
  const { history, clearHistory } = useCalculator();
  const [showFullHistory, setShowFullHistory] = useState(true);
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const router = useRouter();

  const triggerHaptic = () => {
    if (Platform.OS === 'ios') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const handleClearHistory = () => {
    triggerHaptic();
    clearHistory();
  };

  const handleHistoryItemPress = (result: string) => {
    triggerHaptic();
    // Navigate back to calculator with result
    router.push('/(tabs)/');
    // You might want to pass the result to calculator, but for now just navigate
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.header}>
        <ThemedText type="title" style={styles.title}>
          History
        </ThemedText>
        {history.length > 0 && (
          <TouchableOpacity
            style={[
              styles.clearButton,
              isDark ? styles.clearButtonDark : styles.clearButtonLight,
            ]}
            onPress={handleClearHistory}
            activeOpacity={0.7}>
            <ThemedText style={styles.clearButtonText}>Clear All</ThemedText>
          </TouchableOpacity>
        )}
      </ThemedView>

      {history.length === 0 ? (
        <ThemedView style={styles.emptyContainer}>
          <ThemedText style={styles.emptyText}>No calculations yet</ThemedText>
          <ThemedText style={styles.emptySubtext}>
            Your calculation history will appear here
          </ThemedText>
        </ThemedView>
      ) : (
        <ScrollView 
          style={styles.historyScroll}
          showsVerticalScrollIndicator={false}>
          {history.map((calc, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.historyItem,
                isDark ? styles.historyItemDark : styles.historyItemLight,
              ]}
              onPress={() => handleHistoryItemPress(calc.result)}
              activeOpacity={0.7}>
              <ThemedView style={styles.historyContent}>
                <ThemedText style={styles.historyExpression}>
                  {calc.expression}
                </ThemedText>
                <ThemedText style={styles.historyResult}>{calc.result}</ThemedText>
              </ThemedView>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  clearButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
  },
  clearButtonLight: {
    backgroundColor: '#ff6b6b',
  },
  clearButtonDark: {
    backgroundColor: '#ff5252',
  },
  clearButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 8,
    opacity: 0.7,
  },
  emptySubtext: {
    fontSize: 16,
    opacity: 0.5,
  },
  historyScroll: {
    flex: 1,
  },
  historyItem: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  historyItemLight: {
    backgroundColor: '#f0f0f0',
  },
  historyItemDark: {
    backgroundColor: '#2a2a2a',
  },
  historyContent: {
    gap: 8,
  },
  historyExpression: {
    fontSize: 16,
    opacity: 0.7,
  },
  historyResult: {
    fontSize: 24,
    fontWeight: '600',
  },
});

