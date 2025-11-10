import { useCalculator } from '@/contexts/calculator-context';
import { useColorScheme } from '@/hooks/use-color-scheme';
import * as Haptics from 'expo-haptics';
import React, { useState } from 'react';
import { Platform, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';

export function Calculator() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);
  const { addToHistory } = useCalculator();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const triggerHaptic = () => {
    if (Platform.OS === 'ios') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const handleNumberPress = (num: string) => {
    triggerHaptic();
    if (waitingForNewValue) {
      setDisplay(num);
      setWaitingForNewValue(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const handleOperationPress = (op: string) => {
    triggerHaptic();
    const currentValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(currentValue);
    } else if (operation) {
      const result = calculate(previousValue, currentValue, operation);
      setDisplay(String(result));
      setPreviousValue(result);
    }

    setOperation(op);
    setWaitingForNewValue(true);
  };

  const calculate = (prev: number, current: number, op: string): number => {
    switch (op) {
      case '+':
        return prev + current;
      case '-':
        return prev - current;
      case '×':
        return prev * current;
      case '÷':
        return current !== 0 ? prev / current : 0;
      default:
        return current;
    }
  };

  const handleEquals = () => {
    triggerHaptic();
    if (previousValue !== null && operation) {
      const currentValue = parseFloat(display);
      const result = calculate(previousValue, currentValue, operation);
      const expression = `${previousValue} ${operation} ${currentValue}`;
      
      addToHistory(expression, String(result));
      setDisplay(String(result));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForNewValue(true);
    }
  };

  const handleClear = () => {
    triggerHaptic();
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForNewValue(false);
  };

  const handleDecimal = () => {
    triggerHaptic();
    if (waitingForNewValue) {
      setDisplay('0.');
      setWaitingForNewValue(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  };

  const handleDelete = () => {
    triggerHaptic();
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
    }
  };


  const Button = ({ 
    label, 
    onPress, 
    style, 
    textStyle 
  }: { 
    label: string; 
    onPress: () => void; 
    style?: any;
    textStyle?: any;
  }) => (
    <TouchableOpacity
      style={[
        styles.button,
        style,
        isDark ? styles.buttonDark : styles.buttonLight,
      ]}
      onPress={onPress}
      activeOpacity={0.7}>
      <ThemedText style={[styles.buttonText, textStyle]}>{label}</ThemedText>
    </TouchableOpacity>
  );

  const NumberButton = ({ num }: { num: string }) => (
    <Button
      label={num}
      onPress={() => handleNumberPress(num)}
      style={[
        styles.numberButton,
        isDark ? styles.numberButtonDark : styles.numberButtonLight,
      ]}
      textStyle={styles.numberButtonText}
    />
  );

  const OperationButton = ({ op }: { op: string }) => (
    <Button
      label={op}
      onPress={() => handleOperationPress(op)}
      style={[
        styles.operationButton,
        isDark ? styles.operationButtonDark : styles.operationButtonLight,
      ]}
      textStyle={styles.operationButtonText}
    />
  );

  return (
    <ThemedView style={styles.container}>
      {/* Display Section */}
      <ThemedView style={styles.displayContainer}>
        {operation && previousValue !== null && (
          <ThemedText style={styles.expressionText}>
            {previousValue} {operation}
          </ThemedText>
        )}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.displayScroll}>
          <ThemedText style={styles.displayText} numberOfLines={1}>
            {display}
          </ThemedText>
        </ScrollView>
      </ThemedView>

      {/* Buttons Grid */}
      <ThemedView style={styles.buttonsContainer}>
        {/* Row 1 */}
        <ThemedView style={styles.buttonRow}>
          <Button
            label="C"
            onPress={handleClear}
            style={[
              styles.clearButton,
              isDark ? styles.clearButtonDark : styles.clearButtonLight,
            ]}
            textStyle={styles.clearButtonText}
          />
          <Button
            label="⌫"
            onPress={handleDelete}
            style={[
              styles.deleteButton,
              isDark ? styles.deleteButtonDark : styles.deleteButtonLight,
            ]}
            textStyle={styles.deleteButtonText}
          />
          <OperationButton op="÷" />
          <OperationButton op="×" />
        </ThemedView>

        {/* Row 2 */}
        <ThemedView style={styles.buttonRow}>
          <NumberButton num="7" />
          <NumberButton num="8" />
          <NumberButton num="9" />
          <OperationButton op="-" />
        </ThemedView>

        {/* Row 3 */}
        <ThemedView style={styles.buttonRow}>
          <NumberButton num="4" />
          <NumberButton num="5" />
          <NumberButton num="6" />
          <OperationButton op="+" />
        </ThemedView>

        {/* Row 4 */}
        <ThemedView style={styles.buttonRow}>
          <NumberButton num="1" />
          <NumberButton num="2" />
          <NumberButton num="3" />
          <Button
            label="="
            onPress={handleEquals}
            style={[
              styles.equalsButton,
              isDark ? styles.equalsButtonDark : styles.equalsButtonLight,
            ]}
            textStyle={styles.equalsButtonText}
          />
        </ThemedView>

        {/* Row 5 */}
        <ThemedView style={styles.buttonRow}>
          <NumberButton num="0" />
          <Button
            label="."
            onPress={handleDecimal}
            style={[
              styles.decimalButton,
              isDark ? styles.decimalButtonDark : styles.decimalButtonLight,
            ]}
            textStyle={styles.decimalButtonText}
          />
          <Button
            label="="
            onPress={handleEquals}
            style={[
              styles.equalsButton,
              styles.equalsButtonWide,
              isDark ? styles.equalsButtonDark : styles.equalsButtonLight,
            ]}
            textStyle={styles.equalsButtonText}
          />
        </ThemedView>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  displayContainer: {
    paddingTop: 30,
    paddingBottom: 30,
    paddingHorizontal: 20,
    marginTop: 10,
    marginBottom: 20,
    borderRadius: 20,
    minHeight: 160,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  displayScroll: {
    alignItems: 'flex-end',
    justifyContent: 'center',
    minHeight: 60,
  },
  displayText: {
    fontSize: 48,
    fontWeight: '300',
    textAlign: 'right',
    letterSpacing: 1,
    lineHeight: 56,
  },
  expressionText: {
    fontSize: 18,
    opacity: 0.6,
    textAlign: 'right',
    marginBottom: 8,
  },
  buttonsContainer: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    gap: 10,
  },
  button: {
    flex: 1,
    height: 65,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  buttonLight: {
    backgroundColor: '#fff',
  },
  buttonDark: {
    backgroundColor: '#2a2a2a',
  },
  buttonText: {
    fontSize: 22,
    fontWeight: '600',
  },
  numberButton: {},
  numberButtonLight: {
    backgroundColor: '#f5f5f5',
  },
  numberButtonDark: {
    backgroundColor: '#1e1e1e',
  },
  numberButtonText: {
    fontSize: 26,
    fontWeight: '500',
  },
  operationButton: {},
  operationButtonLight: {
    backgroundColor: '#0a7ea4',
  },
  operationButtonDark: {
    backgroundColor: '#0d8fc4',
  },
  operationButtonText: {
    color: '#fff',
    fontSize: 26,
    fontWeight: '600',
  },
  clearButton: {},
  clearButtonLight: {
    backgroundColor: '#ff6b6b',
  },
  clearButtonDark: {
    backgroundColor: '#ff5252',
  },
  clearButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  deleteButton: {},
  deleteButtonLight: {
    backgroundColor: '#ffa726',
  },
  deleteButtonDark: {
    backgroundColor: '#ff9800',
  },
  deleteButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  equalsButton: {},
  equalsButtonWide: {
    flex: 2,
  },
  equalsButtonLight: {
    backgroundColor: '#4caf50',
  },
  equalsButtonDark: {
    backgroundColor: '#66bb6a',
  },
  equalsButtonText: {
    color: '#fff',
    fontSize: 26,
    fontWeight: '600',
  },
  decimalButton: {},
  decimalButtonLight: {
    backgroundColor: '#f5f5f5',
  },
  decimalButtonDark: {
    backgroundColor: '#1e1e1e',
  },
  decimalButtonText: {
    fontSize: 26,
    fontWeight: '500',
  },
});

